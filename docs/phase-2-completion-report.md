# DMRestore Phase 2 completion report

December 5, 2026 Pacific. Phase 2 investigation **PASS**. Feasibility gate **BLOCKED**. Phase 3 stayed closed.

## 1. Executive summary

Phase 2 investigated browser feasibility, current public policy, product value and the minimum data footprint. The investigation supports pausing architecture work. The issue remains meaningful, but there is no evidenced useful supported desktop action with a permitted recipient-side data source.

## 2. Feasibility decision

**BLOCKED**. The [feasibility report](phase-2/feasibility.md) assesses six dimensions. Phase 3 remains gated. [ADR 0002](decisions/0002-phase-2-feasibility-gate.md) records the alternatives.

## 3. Technical evidence

Meta's relevant format pages set explicit desktop or web limits. Browser interfaces can use a supplied, eligible URL, but cannot prove its presence, authorization or benefit on Instagram. The general DOM fixture passed 26 of 26 assertions in a system WebKit host, including stale activation rejection before explicit cleanup of a route-only change. The [experiment](phase-2/experiments/README.md) records the command and limitations.

## 4. Platform authorization

**NOT VERIFIED**. Permissioned sending from professional accounts does not establish recipient extension permission. Current live terms and policies were partly inaccessible. Dated filings and current format-specific Meta docs define risk and supported scope. The [policy refresh](policy-research.md#phase-2-source-refresh) lists sources, conflicts and retrieval limits.

## 5. Approved product scope

None. One research hypothesis remains for an already-delivered, explicitly visible and eligible direct HTTPS URL that lacks an operable affordance. Existing native links remain the baseline.

## 6. Unsupported and excluded features

Exclude reconstruction of web-unavailable button and generic templates, desktop-unavailable quick replies, postbacks, stateful workflow or opt-in actions, absent/hidden destinations, unofficial data paths and provider-wide compatibility claims. See the [capability matrix](phase-2/capability-matrix.md).

## 7. ECC guidance used

`ecc-guide` covered discovery, `research-ops` evidence classification, `architecture-decision-records` the decision format and `security-review` the relevant validation, XSS and sensitive data boundaries. Repository ADR convention and the owner's explicit scope govern this work. `plan-orchestrate` generates manual commands, and `dmux-workflows` adds an orchestration layer. Native tools already met the task needs. `loop-operator` was available as a prompt file. `typescript-patterns`, `tdd-workflow` and the application build/test portions of `verification-loop` did not apply to production code in this task.

## 8. Actual agents

| Assignment | Registered type | Contribution |
| --- | --- | --- |
| A, platform and policy | `docs_researcher`, fixed medium | Researched business messaging, vendor guidance and terms retrieval limits. Primary retrieved additional official format pages. |
| B, browser feasibility | Native `default`, GPT-6.2 Sol/high override | Researched five targets and authored the limited offline DOM experiment. |
| C, product/security | Native `default`, GPT-6.2 Sol/xhigh override | Verified public competitor metadata and product hypotheses, ranked risks, proposed minimal data and observation bounds. |
| D, independent feasibility review | Registered `reviewer`, fixed high | Rechecked direct Meta claims and the evidence limits, confirmed BLOCKED and reported two documentation findings. |

Specialized native assignments substitute for unsupported ECC prompt roles. Current tool declarations expose `explorer`, `docs_researcher`, `reviewer`, `default` and `worker`. Peak three children and primary, one level. Each investigation had read-only ownership except B's isolated experiment files. The primary wrote and checked the documentation and reconciled the gate.

## 9. Browser compatibility

Documented capabilities assessed for Chrome, Firefox, Edge, Brave and Safari. Each still requires packaging, grants, route/cleanup, native accessibility, install/update and distribution checks on real targets. All product compatibility **NOT VERIFIED**. [Browser and data assessment](phase-2/browser-and-data.md).

## 10. Competitive assessment

The comparator advertises unpacked Chromium installation, URL and postback controls and local operation. Public metadata has no detected license or releases. Store availability and working behavior remain **NOT VERIFIED**. The study used public descriptions and metadata only. [Competitive assessment](phase-2/competitive-assessment.md).

## 11. Architecture decisions

**NOT APPLICABLE**. Phase 3 entry requires a GO or sufficiently verified NARROW verdict.

## 12. Selected technology

**NOT APPLICABLE**. Existing Phase 1 candidates remain provisional. The experiment has its own runner and only exercises browser primitives.

## 13. Threat summary

Key threats are unauthorized data/action scope, identifying URL or DM leakage, stale conversation binding, deceptive labels and redirects, excessive host permissions and unsupported sends/opt-ins. The preliminary [data map](phase-2/browser-and-data.md) and [risk updates](risk-register.md#phase-2-risk-updates) record mitigations and open risks. Phase 3 threat model **NOT APPLICABLE**.

## 14. Testing strategy

Preserve fixture isolation. A future permitted product needs unit and synthetic DOM checks, package/network audits, explicit activation and cleanup checks, and separate real target-browser accessibility and lifecycle evidence. Tests would preserve existing native safety paths. [Verification strategy](verification-strategy.md).

## 15. Independent review

The [independent review](phase-2/independent-review.md) found zero Critical, zero High, one Medium and one Low. The private checkpoint records the owner-authorized supersession of the Phase 1 scope line retained in `AGENTS.md`. A later reader must consult the checkpoint and the latest authorization. The general private-replies citation was replaced with the direct official page. The review supports **BLOCKED**.

## 16. Files created or modified

Eleven new files comprise this report, [ADR 0002](decisions/0002-phase-2-feasibility-gate.md), six research and review documents under `docs/phase-2/`, and the three-file offline experiment. Updated the existing policy research, roadmap and risk register. Added the root `CURRENT_PHASE.md` ignore entry beside the owner's existing `AGENTS.md` rule and updated the private checkpoint.

## 17. Actual verification commands and results

| Executed check | Result |
| --- | --- |
| `git status --short --branch`, `git ls-files`, `git check-ignore -v`, `git remote get-url origin`, `codex --version` | **PASS**. Correct repository and local instructions, recorded prior ignore gap, verified current ignores and Codex 0.174.0. |
| `codex app-server --strict-config --print-startup-config` and `git diff --exit-code HEAD -- .codex/config.toml` | **PASS**. Startup config accepted and local file unchanged. This command does not disclose the effective chat settings. |
| `clang` WebKit runner and Node `vm.Script` | **PASS**. Agent and primary reran the native fixture with 26/26 passing, exit 0. The inline script parses. Earlier fresh Chrome context was **BLOCKED** and `WKWebView` probe timed out (**FAIL**). Commands and environment in the [experiment README](phase-2/experiments/README.md). |
| Python structural/relative-link/anchor/scope/ignore/TOML check, narrow secret-pattern scan, `git diff --check` and per-file `git diff --no-index --check` | **PASS**. Verified required documents, nine capability rows, 21 completion-report sections, tracked-change scope and internal references. The narrow scan is paired with review of the actual changed content. |
| Production package, live account, actual navigation and real browser extension tests | **NOT APPLICABLE** to this run. Product compatibility and live consent behavior are **NOT VERIFIED**. |

## 18. Remaining risks and blockers

Essential evidence absent for a supported desktop source, eligible action, authorization and incremental user benefit. Current official terms or written platform clarification are needed for the precise activity. Scope a human comparison separately if warranted. Test/reviewer access, store consent, privacy details and transfer behavior depend on the eventual scope.

## 19. Acceptance criteria

| Criterion | Status |
| --- | --- |
| Phase 2 research, capability classifications, permissions, competition and gated observation plan | **PASS** |
| Phase 2 independent review and final consistency checks | **PASS** |
| Phase 2 evidence for useful allowed CTA recovery | **BLOCKED** |
| Phase 3 specification, architecture and readiness review | **NOT APPLICABLE** while gate is blocked |
| Production implementation, live observation and distribution | Outside requested scope |

## 20. Git status

Initial state `main...origin/main`, HEAD `3c9a711` and a user modification to `.gitignore`. Both local instruction files are ignored and untracked. Final working tree has four tracked modifications (`.gitignore`, policy research, risk register and roadmap) and eleven untracked files under `docs/`. All changes are unstaged. HEAD and its remote tracking relationship are unchanged in the local checkout.

## 21. Next autonomous prompt scope

Resume Phase 2 only for a precise documented and permitted recipient URL source. If paperwork supports the exact use, separately authorize the smallest human-only observation necessary to establish the symptom and user benefit. Re-evaluate the gate before issuing any implementation prompt. If the useful cases remain outside platform support, close the original product as STOP.
