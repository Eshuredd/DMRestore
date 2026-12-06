import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const source = process.env.DMRESTORE_CORE_TEST_SOURCE ?? new URL('../src/core.ts', import.meta.url);
const code = stripTypeScriptTypes(readFileSync(source, 'utf8'));
const core = runInNewContext(`${code}\nDMRestoreCore`, { URL }, {
  filename: typeof source === 'string' ? source : fileURLToPath(source),
});

const destination = 'https://links.example/guide';
const baseline = {
  id: 'fixture-01', kind: 'url', state: 'available',
  visible: destination, metadata: null, hasNativeLink: false,
};

function select(overrides = {}) {
  return core.selectCandidate({ ...baseline, ...overrides });
}

function expectDestination(overrides, href = destination) {
  const candidate = select(overrides);
  assert.equal(candidate?.href, href);
  assert.equal(candidate?.host, 'links.example');
}

test('accepts an explicit visible HTTPS fixture URL', () => expectDestination({}));
test('accepts one explicit URL from metadata alone', () => {
  expectDestination({ visible: null, metadata: `{ "url" : "${destination}" }` });
});
test('compares matching sources after canonicalizing scheme, host and default port', () => {
  expectDestination({ visible: 'HTTPS://LINKS.EXAMPLE:443/guide', metadata: `{"url":"${destination}"}` });
});
test('canonicalizes the origin root and accepts ordinary nested paths', () => {
  expectDestination({ visible: 'https://links.example' }, 'https://links.example/');
  expectDestination({ visible: 'https://links.example/resources/help_1-v2.html/' },
    'https://links.example/resources/help_1-v2.html/');
});
test('returns the actual destination hostname even with a deceptive extra label', () => {
  const candidate = select({ label: 'Completely different site' });
  assert.equal(candidate?.host, 'links.example');
});

for (const [label, overrides] of [
  ['missing message ID', { id: null }],
  ['blank message ID', { id: '' }],
  ['unbounded message ID', { id: 'a'.repeat(41) }],
  ['unsafe message ID', { id: 'two messages' }],
  ['unknown action', { kind: null }],
  ['quick reply', { kind: 'quick-reply' }],
  ['postback', { kind: 'postback' }],
  ['workflow', { kind: 'workflow' }],
  ['disabled control', { state: 'disabled' }],
  ['unknown eligibility', { state: null }],
  ['existing native link', { hasNativeLink: true }],
  ['missing destination', { visible: null, metadata: null }],
  ['blank destination', { visible: '' }],
  ['conflicting sources', { metadata: '{"url":"https://links.example/other"}' }],
  ['bad visible information despite good metadata', { visible: '', metadata: `{"url":"${destination}"}` }],
  ['malformed metadata despite good visible information', { metadata: '{' }],
  ['empty metadata', { metadata: '' }],
  ['missing metadata URL', { metadata: '{}' }],
  ['unexpected metadata URL type', { metadata: '{"url":true}' }],
  ['array metadata', { metadata: `[{"url":"${destination}"}]` }],
  ['metadata label or action override', { metadata: `{"url":"${destination}","label":"other"}` }],
  ['duplicate metadata keys', { metadata: `{"url":"${destination}","url":"${destination}"}` }],
  ['escaped metadata URL', { metadata: '{"url":"https:\\/\\/links.example/guide"}' }],
  ['oversized metadata', { metadata: ` ${' '.repeat(1024)}{"url":"${destination}"}` }],
]) {
  test(`rejects ${label}`, () => assert.equal(select(overrides), null));
}

for (const [label, visible] of [
  ['HTTP', 'http://links.example/guide'],
  ['JavaScript', 'javascript:void(0)'],
  ['data URL', 'data:text/plain,synthetic'],
  ['file URL', 'file:///guide'],
  ['network-path reference', '//links.example/guide'],
  ['relative path', '/guide'],
  ['nondefault port', 'https://links.example:444/guide'],
  ['hostname lookalike', 'https://links.example.other/guide'],
  ['trailing hostname dot', 'https://links.example./guide'],
  ['userinfo', 'https://user@links.example/guide'],
  ['empty userinfo', 'https://@links.example/guide'],
  ['query', 'https://links.example/guide?next=/other'],
  ['fragment', 'https://links.example/guide#other'],
  ['backslash', 'https://links.example\\guide'],
  ['newline', 'https://links.example/gu\nide'],
  ['trailing whitespace', 'https://links.example/guide '],
  ['trailing newline', 'https://links.example/guide\n'],
  ['encoded control', 'https://links.example/guide%0a'],
  ['encoded path delimiter', 'https://links.example/guide%2Fother'],
  ['dot segment', 'https://links.example/one/./guide'],
  ['parent segment', 'https://links.example/one/../guide'],
  ['double slash path', 'https://links.example//guide'],
  ['non-ASCII path', 'https://links.example/guíde'],
  ['oversized URL', `https://links.example/${'a'.repeat(512)}`],
]) {
  test(`rejects ${label} destination`, () => assert.equal(select({ visible }), null));
}
