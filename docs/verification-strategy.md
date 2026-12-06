# Verification strategy

Date: 2026-12-05 (America/Los_Angeles). Everything below describing extension tests is a **future requirement**, not an executed result. Phase 1 has no application to test.

## Phase 1 checks

Verify document inventory and local Markdown links, required roadmap/risk fields, config syntax with the installed strict parser and an invalid-key control, allowlisted effective settings where observable, global-settings hashes, actual agent execution, repository status/diff hygiene, and absence of extension/scaffold files. Record commands and limitations in the completion report. An installed executable or configured role is not an executed product test.

## Future core tests

Use test-first development for validation and lifecycle logic. Fixtures must be independently authored, deterministic, and synthetic; never save DOM dumps, HARs, browser profiles, screenshots, traces, or production message payloads from real accounts. A sanitizer claim does not make a raw private capture acceptable.

| Layer | Meaningful cases | Evidence required |
| --- | --- | --- |
| URL/action validation | Reject `javascript:`, `data:`, `file:`, `blob:`, unknown schemes, malformed URLs, embedded credentials, ambiguous/absent targets, deceptive encoding; explicit policy for HTTP vs HTTPS, redirects and external navigation | Unit tests against an allowlisted scheme policy; no request/prefetch needed to validate |
| Input boundary | Missing fields, unsupported message/action types, oversized values, hostile text/markup | Fail-closed tests; no `innerHTML` from page data |
| DOM lifecycle | Duplicate injection, lazy loading, reordered nodes, removed conversations, rerenders, view switches and stale controls | Deterministic DOM tests with observer cleanup and idempotence assertions |
| Navigation/eligibility | Direct DM load, non-DM→DM SPA entry, DM→non-DM exit, history back/forward, account/conversation change | Synthetic route harness plus browser-specific checks; prove processing stops outside eligible view |
| Interaction | Keyboard activation, accessible names/focus, no double actions, disabled/unknown controls, deliberate click bound to current view | Synthetic E2E and manual assistive-technology checks |
| Privacy/security | No message persistence, sensitive logging, remote assets, unauthorized network or background messaging; forged page events | Storage/log/network assertions over all packaged paths; independent threat-model review |
| Performance | Large synthetic histories, mutation bursts, repeated navigation, idle tabs | CPU/memory/observer and leak measurements; define budgets in Phase 3 before claiming pass |

URL navigation may itself transmit an identifying URL or referrer. Review that flow, omit sensitive values from diagnostics, avoid previews/prefetching, and require explicit user action. A local-only implementation claim must accurately explain intentional link navigation.

## Browser matrix

Chrome and Firefox are intended primary targets, each with a documented minimum supported version selected later. Test current stable and the selected minimum; add Firefox ESR if promised. Edge and Brave are optional only after separate evidence.

Playwright's official [extension recipe](https://playwright.dev/docs/chrome-extensions) supports bundled Chromium persistent contexts, not a universal extension test harness. Use it for synthetic E2E. Verify installed Chrome separately using an approved loading method; verify Firefox with a reviewed `web-ext`/temporary-addon workflow and manual or separately validated automation. Do not weaken normal user browser security for tests. Test installs, permissions denied/revoked, enable/disable/reload, updates, restart behavior, and cleanup. Synthetic success cannot establish Instagram compatibility; later authorized observations need a separately approved data-safe plan.

## Build, dependency and release checks

After tools are selected, pin tool versions, package manager and lockfile; use clean frozen installs; run type checking separately from tests, then unit/DOM tests, Chromium E2E, per-target builds, and manifest/package inspection. Check no development server, HMR, remote executable code, secrets, source captures, or excess permissions ship. Review direct/transitive dependency integrity, vulnerabilities, licenses, install scripts, and generated code. Document reproducible source/build instructions for reviewers.

Future CI should use least privileges and reviewed immutable action references. Do not claim an automated vulnerability scan proves safety. Require independent code and security review plus unresolved-risk acceptance before packaging. Distribution additionally needs governing-terms evidence, accurate privacy/consent declarations, authorized reviewer test access, and explicit user publication approval. Store review is an external outcome, not a test we can pre-certify.

## Reporting convention

PASS = an executed check satisfied its defined criterion; FAIL = executed criterion failed; BLOCKED = a required action cannot proceed for a documented reason; NOT VERIFIED = absent evidence or not run. Distinguish documentation quality checks from unresolved product risks. Preserve only non-sensitive results and synthetic artifacts; no real account material in logs, screenshots, traces, agent memory or Git.
