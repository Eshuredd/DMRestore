# DMRestore Phase 2B offline experiment

The unpacked Manifest V3 extension adds controls to an independently authored inbox served on loopback. Only explicit `https://links.example/` fixture URLs qualify. Activation opens a loopback receipt for the selected path in a new tab. The receipt is the experiment's stand-in for navigation.

## Build and verify

Use Node 26 and npm. The DOM suite additionally uses macOS Command Line Tools and the system WebKit `WebView`. Install the locked development dependency once, then run the checks locally.

```sh
cd experiments/phase-2b
npm ci --ignore-scripts --no-audit --no-fund
npm run typecheck
npm run build
npm run test:coverage
npm run test:manifest
npm run test:dom
```

The manifest check reads `dist/manifest.json` and verifies the two-file package. The DOM suite runs the emitted script, test data, and fixture from memory. AppKit supplies browser-trusted pointer and keyboard events. A test spy captures `window.open` calls and prevents the harness from opening a network request. This suite requires no installed Chromium browser and does not exercise Chrome's extension loader or its isolated world.

## Inspect in Chromium

1. Run `npm run serve` from this directory. The fixture listens on `127.0.0.1:4173`. A sandbox or another process on that port can prevent startup. Start it from an authorized local terminal with that port free.
2. In a separate local Chrome or Chromium test profile, open the extensions manager, enable developer mode, and use **Load unpacked** to select `experiments/phase-2b/dist`. [Chrome unpacked installation guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked).
3. Open `http://127.0.0.1:4173/__dmrestore_phase2b__/first`. Expect one restored control for the visible literal and one for the explicit metadata. The existing native link remains usable. Missing, conflicting, duplicated, malformed, hidden, disabled and workflow cases get no restored control.
4. Use the mouse or focus a restored button with Tab and press Enter or Space. The new tab should show a local receipt with the selected path. Insert a message, switch conversations, use Back and Forward, and try **Leave inbox route**. Controls should follow the current view and disappear on exit. The experiment owns neither the native link nor the disabled control.
5. To check the runtime guard, visit a different path or port with the test profile. The extension has no behavior there. Inspect the synthetic tab's network activity to confirm that restoration requires no requests and only activation opens the local receipt. Unload the extension and stop the fixture server when done.

The installed Chromium steps are a reproducible check for the owner. They were unavailable in the execution environment. See the [completion report](../../docs/phase-2b-completion-report.md) for measured results and the separate manual validation proposal.
