# DMRestore Phase 2B completion report

December 6, 2026 Pacific. **Offline prototype PASS. Live product feasibility BLOCKED.** The experiment restores controls for two explicit synthetic inputs and verifies local activation and lifecycle. An eligible Instagram Web case, its recipient-visible source, and authorization for integration still need evidence. Phase 3 remains closed. [Original feasibility decision](decisions/0002-phase-2-feasibility-gate.md).

## Experimental design and provenance

Plain MV3 and TypeScript fit a single static content script and hand-authored manifest. WXT offers multi-browser tooling but adds framework and packaging conventions that this experiment does not need. The only locked dependency is TypeScript 5.9.3, Apache-2.0, for strict type checking and reproducible JS emit. The test foundation uses the existing Node and macOS tools. All fixture data, controls, and integration code were authored for this task from public browser behavior. The competitor's publicly described hypothesis was context. No competitor implementation or assets were used. [TypeScript setup](https://www.typescriptlang.org/download/) · [TypeScript license](https://github.com/microsoft/TypeScript/blob/v5.9.3/LICENSE.txt) · [WXT scope](https://wxt.dev/guide/introduction.html).

| Approach | Input and source | Permissions and behavior | Assumptions, risks and validation |
| --- | --- | --- | --- |
| Visible literal URL | One explicitly marked plain-text destination in an eligible synthetic row | Static loopback content script. Parse exact HTTPS fixture URL, bind to the current row and offer a local receipt. | A synthetic marker is an input contract. Live visible-source semantics and permission are unverified. Validate duplicate/hidden inputs, hostile strings and stale routes. |
| Explicit fixture metadata | A single literal `url` property on the same synthetic row | Same match and binding. If both sources are supplied they must agree after canonicalization. | The fixture metadata is deliberately authored. It says nothing about data sent to or exposed by Instagram. Review schema, validate malformed or ambiguous inputs, and exclude unknown actions. |
| Existing native link | Link already rendered by the page | Leave the native control in place. | Protected behavior or native safety UI may carry additional context. Test that no duplicate appears. |
| Non-public client state | Hypothetical data beyond public or permitted interfaces | No prototype access. No recorded permission for this source. | Necessity first requires evidence of a useful case and the limits of visible/approved sources. Separate eligibility, security, platform authorization and owner review would be required. Private request replay, gated actions and intentional restrictions are excluded. |

The extension matches the top-level loopback fixture and checks the exact origin and route before reading the fixture. Use the DOM as rendered even if a framework owns the page. The page and extension can share DOM while keeping JavaScript environments isolated. Neither page metadata nor isolation authenticates an input. Current view identity, the original row and source, and the reparsed destination must match again on a trusted click. The button uses text and native semantics. The local receipt gets only a validated synthetic path and opens with `noopener,noreferrer`. Rendering makes no request. [Chrome content scripts](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts) · [Window.open](https://developer.mozilla.org/en-US/docs/Web/API/Window/open).

DOM updates and route updates are separate. Body observation is shallow and subtree observation is restricted to the fixture. Mutation-driven rescans are coalesced, fixture size and row structure are capped, and duplicate IDs are counted per view. The script uses `currententrychange` where available and a URL recheck fallback elsewhere. It disconnects observers and discards owned controls when leaving the eligible route or suspending the page. Entry from an initially unmatched document may require a reload. Theme/locale behavior, complex real DOM structure, and sustained performance on a busy page remain unmeasured. [MutationObserver](https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver) · [Navigation API](https://developer.mozilla.org/en-US/docs/Web/API/Navigation/currententrychange_event).

## Execution, files and verification

ECC `tdd-workflow` guided red/green testing, `typescript-patterns` guided strict typed boundaries, and `security-review` guided the permission, data and URL checks. Native collaboration used three independent assignments at peak. A (`docs_researcher`) researched browser mechanisms and tooling. B (`worker`) authored and tested the pure validator. C (native Sol with extra-high reasoning) reviewed the preimplementation threat boundaries. D (`reviewer`, high) independently reviewed code, security and the generated manifest. Primary integrated the fixture, content script, local server, compiled artifact and native test harness.

New files live in [`experiments/phase-2b/`](../experiments/phase-2b/README.md), with the source validator and content script, fixture HTML/CSS/JS, tests, local scripts, manifest, TS configuration, npm lockfile and run instructions. The two generated files in `dist/` are ignored. This report, the risk register and the local phase checkpoint record the outcome. `AGENTS.md` and `.codex/config.toml` were preserved.

| Check | Result |
| --- | --- |
| Package identity and locked install | **PASS**. npm metadata matched TypeScript 5.9.3, Apache-2.0, and the stored SHA-512. Installation used `--ignore-scripts --no-audit --no-fund`. A subsequent `npm ci --offline --ignore-scripts --no-audit --no-fund` succeeded with the downloaded cache. Initial npm DNS required a reviewed escalation. |
| Core TDD | **PASS**. Five expected failures against a temporary no-op core. `npm run test:coverage` passed 53 of 53. Core only scored 100% lines, 97.73% branches and 100% functions. |
| Strict compilation and package | **PASS**. `npm run typecheck`, `npm run build`, and `npm run test:manifest`. Two successive builds yielded identical SHA-256 hashes for `dist/manifest.json` and `dist/restore.js`. No background, API `permissions`, `host_permissions`, remote resources or storage. The static content-script match still grants that fixture site access and may appear in browser permissions UI. [Chrome match patterns](https://developer.chrome.com/docs/extensions/develop/concepts/match-patterns) · [Chrome permissions](https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions). |
| DOM and native input | **PASS**, 29 of 29. First no-op run failed 10 expected behavior checks. The accessibility regression failed against the pre-fix artifact. `npm run test:dom` exercised the compiled script in system WebKit with simulated native mouse, Enter and Space input. It captured the correct local URL and flags, rejected a trusted click after a synchronous source change, and observed zero resource entries in the offline harness. Actual referrer/opener behavior and content-script isolation in an installed browser remain unmeasured. |
| Loopback fixture HTTP | **PASS**. Eight Python `http.client` checks against `node scripts/serve.mjs` using a temporary loopback bind. Verified the fixture and assets, local receipt, and rejection of invalid path, foreign Host, POST and access to an unserved private file. Shell sandbox blocked loopback until the narrow bind was reviewed. |
| Installed Chromium extension | **BLOCKED** in this environment. Chrome DevTools could not find Chrome Stable. Playwright Chromium was unavailable. No target browser or automation binary was installed. Actual match enforcement, extension lifecycle, permissions prompts, screen reader and live browser accessibility are **NOT VERIFIED**. [Playwright extension limits](https://playwright.dev/docs/chrome-extensions). |

## Independent review and corrections

D found zero Critical and zero High defects and confirmed the narrow manifest, absence of external data sinks in the content script and loopback receipt mapping. The reviewer rechecked and closed both Medium findings. The original broad subtree observation and repeated scans were replaced with a fixture-scoped observer, coalesced work and linear ID counts per view. The accessibility fix rejects hidden and inert inputs and controls. The DOM suite checks over-limit recovery, exclusion and reinstatement of eligible controls. Fixture subtree event volume and text-node size have no hard cap. Browser background networking was not measured. A page can still forge DOM markers or interfere with page UI, so the technical controls cannot establish provenance on an arbitrary live site.

## Gate reassessment

| Outcome | Status |
| --- | --- |
| Offline prototype feasibility and synthetic control restoration | **PASS** for the defined fixture, safe no-ops and tested lifecycle. |
| Browser extension compilation and manifest | **PASS** for the local MV3 artifact. |
| Browser compatibility | **NOT VERIFIED** for packaged extension execution and real target-browser assistive technology. WebKit DOM harness **PASS** within its scope. |
| Actual Instagram compatibility and required live data | **NOT VERIFIED**. No proved eligible rendered URL source distinct from known unsupported formats. |
| Platform authorization | **NOT VERIFIED** for live integration. Separate approval and precise documented permission are required. |
| Security and privacy | **PASS** for reviewed synthetic scope and measured guard behavior. Live scope **NOT VERIFIED**. |
| Production readiness | **NOT APPLICABLE** to the experiment. |
| Store eligibility and public distribution | **NOT VERIFIED**. No store or publication action was reviewed or taken. |

## Controlled validation procedure

### A. Normal-interface manual observation

After separately authorizing the study, the owner authenticates manually and uses existing controlled test conversations they are authorized to view. Compare the same pre-authored test case in official mobile and desktop interfaces. Prefer already-read cases. Opening a native conversation may change read state. Do not click a control to discover its semantics. Use the sender's independently known configuration or an authoritative format description.

| Classify as | Evidence to record |
| --- | --- |
| Ordinary URL link | Desktop visibly shows an already operable direct link. |
| Missing direct URL button | The known authored action is navigation only, mobile shows its control, and desktop lacks the affordance. Record separately whether the exact eligible URL is already visible on desktop and whether a restriction applies. |
| Quick reply | Authored reply action would send a message. Exclude. |
| Postback | Authored action invokes a provider or server response. Exclude. |
| Stateful workflow action | Authored action changes consent, workflow or account state. Exclude. |
| Undelivered destination | Sender confirms the destination only arrives after a later step. Exclude. |
| Unknown action type | Evidence does not establish both type and availability. Leave unresolved. |

Report synthetic case label, coarse client/browser version, known action type, visibility/eligibility flags and whether desktop exposes the same already known URL. Retain no URLs, message contents, screenshots, auth material, account IDs or unrelated messages. Stop for an account warning, authorization boundary, unexpected data, a need to activate a control, or a possible unintended side effect. See the [earlier observation proposal](phase-2/observation-plan.md).

### B. Future live extension validation

**BLOCKED**. The question is whether one already delivered, explicitly visible, eligible direct URL on ordinary desktop UI can be associated with its message and presented without changing native routing or workflow behavior. Needed data would be only that visible URL and current-view binding. No permitted live integration source was established. First obtain current official documentation or written platform clarification for the exact access and action, demonstrate a useful eligible case with A, and secure separate owner approval for a reviewed plan. If warranted, propose temporary user-initiated tab access for the exact origin and view, one dedicated allowed synthetic conversation, no persistence, no capture, no external diagnostics, and independent security review before live loading. Record yes/no eligibility and behavior only. Stop if the scope needs hidden application state, an unsupported or gated control, additional account access, a warning, or unexpected data/side effects. Neither A nor B ran during Phase 2B.

## Recommendation and Git state

**BLOCKED** for the original product and live extension validation. The owner can run the [offline demo](../experiments/phase-2b/README.md) and separately decide on the narrowly scoped manual comparison. Reassess after a supported native desktop case and a documented permitted recipient source. The gate does not enter Phase 3 automatically.

Local `main` remains at `0b50165`, tracking `origin/main`. Git already tracked both instruction files following the owner's temporary publication. This task updated only the checkpoint among them and preserved their index state. The final tree contains two modified tracked files (checkpoint and risk register) and 18 untracked files (experiment and this report). All changes are unstaged. No commit, push, removal or history change occurred.
