# Offline DOM and route experiment

Run on 2026-12-05 (America/Los_Angeles). [The fixture](synthetic-dom.html) and [its runner](run-webkit.m) were written independently using native DOM and History APIs. The fixture supplies its own availability, action kind, view identity, and destination. It uses reserved `.invalid` domains, contains no external resources, and records a counter in memory when the harness simulates activation. Loading the HTML string supplies the base origin for path changes without fetching a document.

## Reproduction

From the repository root on macOS with Apple Command Line Tools installed:

```sh
dmrestore_fixture_dir=$(mktemp -d /private/tmp/dmrestore-webkit.XXXXXXXX)
clang -fobjc-arc -Werror -Wno-deprecated-declarations -framework Cocoa -framework WebKit \
  docs/phase-2/experiments/run-webkit.m -o "$dmrestore_fixture_dir/run-webkit" &&
  "$dmrestore_fixture_dir/run-webkit" docs/phase-2/experiments/synthetic-dom.html
```

## Executed checks

| Check | Result |
| --- | --- |
| Native WebKit DOM fixture | **PASS**, 26/26 assertions in pathname mode, exit 0. macOS 15.7.4 (24G517), Apple clang 17.0.0 (clang-1700.0.13.5), system `WebView` reporting `AppleWebKit/605.1.15`. LaunchServices / XPC warnings were emitted and the assertions completed. |
| JavaScript syntax | **PASS**, Node 26.14.0 compiled the inline script using `vm.Script`. |
| Chrome DevTools fresh context | **BLOCKED**, stable Chrome executable missing at the expected location. The browser UI tool reported no connected browsers. |
| Initial Swift `WKWebView` smoke probe | **FAIL**, Apple Swift 6.1.2 compiled and ran the probe, which emitted sandbox/XPC warnings and timed out before loading. The working runner uses the system's legacy `WebView`. |

The checks cover initial route exclusion, explicit data arriving after an empty view, missing/disabled/unsupported/ambiguous data, ten rejected URL strings, idempotent rendering, target mutation, a same-document route-only change, stale activation before cleanup, route exit and observer disconnection.

The route-only `replaceState` changed the pathname while leaving the old button connected, with neither a DOM observer callback nor a `popstate` event. The activation recheck rejected that stale button, and an explicit reconciliation call then removed it. That call is a fixture step representing an independent route signal. Production route handling, actual user input and screen-reader behavior, permission and injection lifecycle, destination navigation, and all installed-browser extension testing remain **NOT VERIFIED**. The result establishes behavior with supplied data only. A supported, permitted source and eligibility contract for real controls remain unresolved. [MDN popstate reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/popstate_event).
