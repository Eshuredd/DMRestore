# Evidence-based roadmap

Date: 2026-12-05 (America/Los_Angeles). This is a gated proposal, not authorization for later work. Begin each subsequent phase only after explicit user instruction. Narrow, reorder, or stop the roadmap if feasibility or policy evidence requires it.

## Phase 1 — Environment verification and project foundation

- **Objective:** establish actual tooling/agent capabilities, guardrails and researched project direction.
- **Dependencies:** local initialized repository and available read-only/public research tools.
- **Deliverables:** AGENTS, nine requested foundation documents, supported minimal local configuration, evidence, review and completion report.
- **Acceptance:** all requested documents exist and agree; actual independent agents return findings; configuration support and limits are recorded; no global changes or extension work; critical/high review defects resolved.
- **Verification:** version probes, invalid-key config control, allowlisted config read if available, global hash comparison, documentation checks, independent reviewer and primary review.
- **Blockers:** inability to read essential environment/config evidence; unresolved claims must remain NOT VERIFIED rather than fabricated.
- **Roles:** explorer, docs researcher, policy/security researcher, independent reviewer; primary reconciles.

## Phase 2 — Technical feasibility investigation and policy validation

**Current gate: BLOCKED.** Meta documents unavailable web/desktop formats, and no supported eligible missing-URL source or recipient extension authorization was established. See the [Phase 2 decision](decisions/0002-phase-2-feasibility-gate.md). The [manual observation plan](phase-2/observation-plan.md) requires separate approval if needed.

- **Objective:** decide whether a useful permitted subset can work, beginning with URL controls.
- **Dependencies:** Phase 1 accepted and explicit Phase 2 instruction. Live observations additionally require an authorized, data-safe plan and sufficient governing-terms/action-path clearance; instruction alone is not permission to bypass controls.
- **Deliverables:** capability matrix, governing-terms/source refresh, action classification, data/permission map, independently authored synthetic fixtures, feasibility decision with stop/narrow alternatives. Tooling experiments only within newly authorized scope.
- **Acceptance:** identify necessary information on a supported permitted surface; explain why a missing control is not an intentional restriction; classify each action; demonstrate minimum-access/SPA strategy or reject it. No credential extraction/private endpoint workaround.
- **Verification:** source review, synthetic route/data experiments where authorized; separately approved observations must capture no private artifacts. Independent policy and security challenge.
- **Blockers:** unavailable CTA data, undocumented endpoints, gated/disabled controls, unsettled live terms, incompatible restrictions, unsafe reviewer access.
- **Roles:** explorer, docs researcher, native architect/feasibility worker, security reviewer equivalent.

## Phase 3 — Architecture and detailed product specification

**Entry is blocked** until Phase 2 establishes a sufficiently verified and useful scope with an affirmative GO or NARROW decision.

- **Objective:** turn the approved subset into a small design with measurable constraints.
- **Dependencies:** affirmative Phase 2 feasibility/policy decision and explicit instruction.
- **Deliverables:** action contract, threat model, permission/consent plan, browser minimums, data lifecycle, accessibility/error design, performance budgets, ADRs, tooling decision.
- **Acceptance:** every permission/data field/action has a purpose; no unapproved API/bridge/network path; fail-closed lifecycle and release matrix defined; React/background execution justified if chosen.
- **Verification:** independent architecture/security review and traceability from requirements to planned tests.
- **Blockers:** ambiguous current-view binding, unbounded data access, unsupported cross-browser design, unresolved disclosure timing.
- **Roles:** architect equivalent, planner equivalent, docs researcher, independent reviewer.

## Phase 4 — Core extension implementation

- **Objective:** implement only the approved core and minimal browser adapters.
- **Dependencies:** reviewed Phase 3 specification and explicit instruction; review dependencies before installation.
- **Deliverables:** original strict TypeScript, manifests/build tooling/lockfile, URL and action validation, deterministic synthetic fixtures, test-first core tests, scoped eligibility/teardown.
- **Acceptance:** supported actions work on fixtures; unsupported/unsafe actions fail closed; no forbidden data flows or sending; frozen builds reproducible.
- **Verification:** type check, core/DOM tests, dependency/license review and generated-manifest inspection.
- **Blockers:** data path diverges from approved design; unsafe URL/action or excess permissions needed.
- **Roles:** implementation worker, TDD equivalent, build resolver only on concrete failure, reviewer.

## Phase 5 — User interface, reliability and cross-browser support

- **Objective:** deliver accessible presentation and stable lifecycle for the supported subset.
- **Dependencies:** verified core and explicit instruction.
- **Deliverables:** original scoped CSS, light/dark states, clear errors/unsupported states, reliable navigation/loading, per-browser packaging and compatibility evidence.
- **Acceptance:** current-view binding survives the test matrix; keyboard/focus/contrast requirements met; Chrome/Firefox targets pass their distinct checks; optional browsers only claimed after testing.
- **Verification:** synthetic Chromium E2E, real target-browser checks, accessibility review, repeated navigation and performance budgets.
- **Blockers:** SPA injection gaps, platform markup drift, browser differences, ambiguous unsupported formats.
- **Roles:** UI worker, accessibility reviewer, E2E runner equivalent, cross-browser reviewer.

## Phase 6 — Security audit and comprehensive testing

- **Objective:** validate security/privacy claims against the packaged build.
- **Dependencies:** feature-complete candidate, explicit instruction and approved evidence plan.
- **Deliverables:** independent threat-model/code/security reports, network/storage/log audit, full regression/browser/performance results, resolved findings and residual risks.
- **Acceptance:** no open critical/high release defects; safe scheme and stale-binding checks pass; no sensitive artifact retention; reproducible packages match reviewed source.
- **Verification:** adversarial synthetic fixtures, forged event/message tests if any bridges exist, package/dependency audit and manual browser checks. Live claims need authorized supporting evidence.
- **Blockers:** exfiltration/logging, unsafe dependencies, account-safety risk, unsupported claims.
- **Roles:** independent security reviewer, code reviewer, E2E equivalent; primary independently verifies.

## Phase 7 — Release packaging and documentation

- **Objective:** prepare a reviewable release candidate; publication remains separate.
- **Dependencies:** Phase 6 gates passed, live terms refreshed/cleared, explicit instruction.
- **Deliverables:** versioned browser packages, original notices/license, source/build instructions, privacy policy/consent UX/store declarations, user/troubleshooting docs, authorized reviewer test plan.
- **Acceptance:** package/source reproducibility, accurate least-access declarations, no private credentials in repo, independently reviewed naming/IP and security claims; reviewer can evaluate without personal private-data disclosure.
- **Verification:** clean install/update/uninstall matrix, privacy flow review, source/package comparison and store checklist using current policies.
- **Blockers:** unresolved store review access, permission/consent mismatch, ownership/trademark issue, platform permission uncertainty, missing signing/developer requirements.
- **Roles:** release worker, documentation updater equivalent, security/policy reviewer, independent reviewer.

## Phase 8 — Landing page, distribution and marketing

- **Objective:** distribute a verified release with truthful documentation.
- **Dependencies:** release gates passed, explicit approval for each remote/public action and any account/cost; current store review outcomes.
- **Deliverables:** approved GitHub repository/release, listings where accepted, static landing page/privacy links, non-affiliated branding and support/maintenance plan.
- **Acceptance:** only verified features/browsers claimed, required notices available, store decisions recorded, no analytics/tracking, no implied Meta/ManyChat endorsement.
- **Verification:** approved publication receipts, package links/checksums, clean install and landing-page checks; external approval recorded as outcome, never predicted PASS.
- **Blockers:** store rejection, unavailable permission, trademark conflict, maintenance burden, missing user publication approval.
- **Roles:** documentation/release worker, policy reviewer, independent reviewer; primary handles authorized external actions.
