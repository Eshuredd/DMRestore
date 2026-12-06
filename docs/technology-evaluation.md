# Technology evaluation and preliminary architecture

Researched 2026-12-05 (America/Los_Angeles). Recommendations are provisional; no packages or extension scaffold were installed. Browser documentation establishes platform capabilities, not recoverability of Instagram CTA data.

## Stack evaluation

| Choice | Recommendation and rationale | Alternative / cost / verification |
| --- | --- | --- |
| WXT | Leading candidate for browser-target build tooling; its docs display v0.21.5 and describe major-browser support | Compare minimal Vite + handwritten manifests. WXT adds conventions/dependencies and does not normalize all extension APIs. Inspect generated outputs before adopting. [WXT](https://wxt.dev/guide/introduction.html), [entrypoints](https://wxt.dev/guide/essentials/entrypoints) |
| TypeScript | Use strict checking for future logic and explicit untrusted-input boundaries | Plain JS is smaller tooling but weaker static checks. Pin compiler and run a separate type check. [strict option](https://www.typescriptlang.org/tsconfig/strict) |
| React | Defer; no settings interface need has been established | Plain DOM/CSS for small controls; reconsider only for a substantial settings surface |
| CSS | Original, scoped styles with native controls and explicit light/dark/accessibility states | Do not copy Instagram proprietary assets or competitor styles; test against host page conflicts |
| Vitest | Candidate for pure logic and deterministic DOM tests; Vite alignment | DOM mocks add a dependency and cannot prove browser isolation/permissions. Run type checking separately. [features](https://vitest.dev/guide/features.html), [writing tests](https://vitest.dev/guide/learn/writing-tests.html) |
| Playwright | Candidate for synthetic packaged-extension E2E in bundled Chromium with a persistent context | Official recipe says Chrome/Edge removed the needed sideload flags. This does not test Firefox extensions or prove installed-browser compatibility. [extension testing](https://playwright.dev/docs/chrome-extensions) |
| GitHub Actions | Future CI: type checking, tests, builds, manifest/security/dependency checks | Pin actions to reviewed commit SHAs, least token permissions; do not create remote resources now |
| GitHub Pages | Reasonable future static documentation/landing page | Defer to Phase 8; no deployment now. [GitHub deployment guide](https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically) |
| Manifest V3 | Target for Chromium; verify Firefox MV3 output separately | Shared source does not imply identical manifests or lifecycle. Do not add background execution unnecessarily |
| MIT | Intended license for original work only | Confirm ownership, licenses and notices before a release; no license grant for competitor material |

Choose one package manager and a supported Node/toolchain combination when implementation is authorized. Installed Node 26 availability is not a tested WXT/Vitest compatibility result. Pin actual versions and lockfile after checking requirements. No dependency versions are selected by this document except the observed WXT documentation version.

## Browser execution facts

Chrome content scripts can read/change the DOM while keeping their JavaScript variables isolated from the page. The default world is isolated. Mozilla documents a similar separation with a clean DOM view. Neither provides evidence that missing Instagram control metadata is present. [Chrome content scripts](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts), [Mozilla content scripts](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_scripts).

Chrome MV3 background execution uses service workers. MDN's background reference (modified October 14, 2026) says Firefox does not support `background.service_worker`, and describes a scripts/service-worker fallback for newer browsers. Browser-specific outputs or a validated dual declaration may be necessary if background code is justified. Prefer no background context initially. [Chrome MV3](https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3/), [MDN background](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/background).

Edge and Brave share Chromium ancestry but may differ in versions, settings, install paths, and policies. Treat support as a separate measured claim. Firefox release/install/signing and reviewer requirements need their own workflow; Playwright's general Firefox support is not evidence of an extension-loading recipe.

## Minimum-access strategies to compare in Phase 2

| Candidate | Benefit | Limitation |
| --- | --- | --- |
| Static content script matched to `https://www.instagram.com/direct/*` | Candidate limits initial document injection | Exact paths/domains unverified; navigation into DMs from a non-matching SPA document may not inject. Code can remain after leaving DMs and must stop processing/tear down. Test rather than broaden silently. |
| User activation with `activeTab` and `scripting` | Temporary access after invocation | Additional activation UX and adapter/background responsibilities; route guard still needed. [Chrome activeTab](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab) |
| Optional host access | User can grant access when needed | Grant is host scoped, not DM-path scoped; declaration and warning behavior require browser tests. |

Chrome ignores paths in `host_permissions`; `/direct/*` there cannot enforce DM-only access. Content-script matches and runtime route/current-view guards serve different purposes. Avoid `<all_urls>`, unnecessary subdomains, `cookies`, `webRequest`, `debugger`, `tabs`, storage, and `webNavigation` unless a reviewed implementation proves need. [Chrome match patterns](https://developer.chrome.com/docs/extensions/develop/concepts/match-patterns) (footer September 18, 2012 UTC), [permission declaration](https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions), [Mozilla patterns](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Match_patterns).

Chrome offers History API navigation events through `webNavigation`, with its own permission; this is an alternative to evaluate, not a permission approved by Phase 1. A DOM observer alone does not establish reliable SPA route detection. [webNavigation](https://developer.chrome.com/docs/extensions/reference/api/webNavigation).

## Original architecture hypothesis

If policy and data-access gates pass, separate small responsibilities: route/view eligibility → bounded DOM observation → untrusted-data validation → normalized supported-action description → safe accessible rendering → explicit user activation. Teardown must discard transient state on route/view changes. Pure URL/action validation should have no browser dependency. Never guess missing URLs or silently bind a control to another conversation.

No page-world bridge, fetch/XHR interception, private API adapter, session extraction, or background message sending is approved. If a bridge or network action becomes necessary, stop and reassess scope, policy, spoofing risks, and permission requirements. Safest fallback is a narrower DOM-only URL feature or no feature.

All linked living documentation was read during this investigation. Unless a visible date/version is stated above, no release/version or effective date was exposed in the collected excerpt. Recheck sources when choosing dependencies and defining a minimum browser version.
