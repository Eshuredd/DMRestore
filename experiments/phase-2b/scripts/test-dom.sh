#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
test_dir=$(mktemp -d)
trap 'rm -f "$test_dir/dom.html" "$test_dir/webkit"; rmdir "$test_dir"' EXIT
node --input-type=module - "$test_dir/dom.html" <<'JS'
import { readFile, writeFile } from 'node:fs/promises';
const [inbox, css, fixture, tests] = await Promise.all(
  ['fixture/inbox.html', 'fixture/fixture.css', 'fixture/fixture.js', 'tests/dom.js'].map((file) => readFile(file, 'utf8')),
);
const built = process.env.DMRESTORE_DOM_RED === '1' ?
  'globalThis.__phase2bBoot = () => {};' :
  `${await readFile('dist/restore.js', 'utf8')}\nglobalThis.__phase2bBoot = DMRestoreExperiment.start;`;
const html = inbox
  .replace('<meta charset="utf-8">', `<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'">`)
  .replace('<link rel="stylesheet" href="/__dmrestore_phase2b__/fixture.css">', () => `<style>${css}</style>`)
  .replace('<script src="/__dmrestore_phase2b__/fixture.js"></script>', () => `<script>
    globalThis.__phase2bOpened = [];
    window.open = (...args) => { __phase2bOpened.push(args); return null; };
    ${fixture}\n${built}\n${tests}</script>`);
await writeFile(process.argv[2], html);
JS
clang -fobjc-arc -Werror -Wno-deprecated-declarations -framework Cocoa -framework WebKit tests/webkit.m -o "$test_dir/webkit"
"$test_dir/webkit" "$test_dir/dom.html"
