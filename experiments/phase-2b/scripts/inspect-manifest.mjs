import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
assert.deepEqual((await readdir(dist)).sort(), ['manifest.json', 'restore.js']);
const file = await readFile(new URL('manifest.json', dist), 'utf8');
assert.equal(file, await readFile(new URL('../manifest.json', import.meta.url), 'utf8'));
const manifest = JSON.parse(file);
assert.deepEqual(Object.keys(manifest).sort(), ['content_scripts', 'description', 'manifest_version', 'name', 'version']);
assert.equal(manifest.manifest_version, 3);
assert.deepEqual(manifest.content_scripts, [{
  matches: ['http://127.0.0.1:4173/__dmrestore_phase2b__/*'],
  js: ['restore.js'], all_frames: false, run_at: 'document_idle', world: 'ISOLATED',
}]);
console.log('PASS: two packaged files, one top-frame isolated loopback content script, no background or API permissions');
