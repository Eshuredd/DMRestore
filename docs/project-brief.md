# Project brief

Research date: **2026-12-05, America/Los_Angeles**. Status: foundation only; no working extension exists.

## Problem and intended outcome

Some users report missing interactive controls in Instagram Web direct messages, particularly automation-generated messages. The report is a problem statement supplied by the project owner, not a reproduced defect. We do not yet know whether missing controls represent a presentation defect, absent data, unsupported message types, an account rollout, or an intentional platform restriction.

The proposed product would expose supported, permitted controls using information the authenticated user is already authorized to access, with local processing and minimal permissions. No recovery, compatibility, ManyChat support, or compliance claim is established by Phase 1.

## Proposed requirements and evidence status

| Proposed capability | Status | Gate |
| --- | --- | --- |
| Restore URL buttons in authorized DMs | NOT VERIFIED | Data availability and supported action path |
| Other interactive/ManyChat/similar automation formats | NOT VERIFIED | Separate format and action classification; exclude actions requiring prohibited sending or bypass |
| User-initiated interaction and safe URLs | Required design constraint | Negative tests and reviewed data flows |
| Chrome and Firefox | Intended targets; NOT VERIFIED | Real packaged extension matrix |
| Edge and Brave | Optional; NOT VERIFIED | Separate browser testing and distribution evaluation |
| Native-looking light/dark UI and accessible controls | Proposed | Independent CSS, keyboard/assistive technology checks |
| Conversation navigation, lazy loading, unsupported types, clear errors | Proposed | Lifecycle and fail-closed tests |
| Minimal resource use and local-only processing | Required design constraint; implementation NOT VERIFIED | Performance, storage, logging, and network checks |

URL-only restoration is the first candidate to investigate. Do not reinterpret postbacks, quick replies, or messages as ordinary links. Leave unsupported or gated controls unavailable.

## Boundaries

No backend, database, account registration, API subscription, cloud infrastructure, telemetry, analytics, remote code, or advertising. No credential/cookie/token collection, unauthorized access, message exfiltration, account automation, automated sending, or unrelated scraping. Any later necessary network action requires a documented review before implementation.

Phase 1 delivers documents, environment evidence, minimal supported local settings, and independent review. It authorizes no Instagram interaction scripts, account observation, scaffolding, package installation, remote repository, push, release, store submission, or deployment. Later phases each need explicit instruction.

## Independence and licensing intent

The owner supplied a comparable project URL as competitive context: <https://github.com/MinhaeSong/dm-cta-buttons-for-instagram>. Its code, assets, and documentation were not inspected or reused in this work; current license status is NOT VERIFIED. The architecture derives from browser documentation and original reasoning. Plan MIT licensing for independently authored materials after ownership and dependency licenses are confirmed; no third-party material is relicensed here. DMRestore is provisional; naming/trademark clearance remains open.

## Decisions and open gates

See [foundation decision](decisions/0001-project-foundation.md), [technology evaluation](technology-evaluation.md), [policy research](policy-research.md), [risk register](risk-register.md), and [roadmap](roadmap.md). Phase 2 must determine whether a useful subset is both technically feasible and permitted. A conclusion to narrow or stop the product is an acceptable feasibility outcome.
