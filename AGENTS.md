# DMRestore engineering instructions

## Objective and current scope

DMRestore is a working name for an independently implemented, privacy-focused browser extension proposed to restore missing controls in Instagram Web DMs already accessible to the authenticated user. Feasibility and platform permission are unverified. Read `docs/project-brief.md`, the current roadmap, and risk register before work.

[`CURRENT_PHASE.md`](CURRENT_PHASE.md) is the authoritative record of current scope, milestones, gate decisions, and stop conditions. Update it when the owner explicitly authorizes work or evidence changes the checkpoint. A roadmap, proposed milestone, or historical decision record grants no authorization by itself.

## Evidence and release gates

Assess each gate separately for the activity proposed and record the evidence and unresolved questions.

| Gate | What it decides |
| --- | --- |
| Technical feasibility | Whether a specific approach works and under what tested conditions. Distinguish synthetic results, observed client behavior, and remaining unknowns. |
| Security and privacy | Whether the proposed inputs, permissions, handling, and actions are safe for the intended environment. An unresolved issue blocks work that would expose the affected data or accounts. |
| Platform authorization | Whether the specific platform access and actions are permitted. A technical success, an account owner's consent, or a browser permission grant does not establish platform permission. |
| Production readiness | Whether the selected scope, architecture, tests, and independent reviews support reliable production use. |
| Browser store eligibility | Whether a specific package and its disclosures meet each target store's requirements. Record review outcomes separately from eligibility estimates. |
| Public distribution | Whether applicable upstream gates for the release channel are satisfied and the owner has explicitly authorized publication. |

Unresolved platform or store questions do not automatically block safe offline experiments or general browser prototypes that the current phase explicitly authorizes. Live platform work must satisfy the applicable security, privacy, eligibility, and authorization requirements for its exact scope. A passed technical experiment does not clear any later gate.

## Technical investigation and experiments

Prefer official documentation. Undocumented behavior may be researched through permitted means as a compatibility and maintenance risk. A documentation gap alone establishes neither technical impossibility nor illegality. Any proposal to access non-public application state requires separate authorization and an eligibility and security assessment before access. Do not implement an unsupported interaction solely because it is technically possible.

When the current phase explicitly authorizes the work, permissible experiments include independently authored offline proofs of concept, synthetic message and button fixtures, browser extension prototypes, DOM rendering, URL validation, browser lifecycle tests, and investigation of documented or otherwise permitted client-side surfaces. Manual observations through normal browser interfaces also require the separate live-testing authorization below if they involve a live platform or account.

An experimental prototype may precede the final production architecture. Define a narrow research question, justify the minimum permissions, prefer synthetic data, and isolate the prototype from production code. Avoid persistent private-data storage and external data transmission. Fail safely, run relevant tests, document limitations, and obtain independent security review before live use. Never present or publish an experimental prototype as production-ready.

## Security and privacy

- Never collect credentials, passwords, authentication tokens, or cookies; never extract session material.
- Never bypass authentication, access controls, rollouts, disabled actions, intentional feature restrictions, sender workflow gates, anti-abuse measures, or platform safeguards. User access and browser permission do not establish platform authorization. Never replay private messaging requests.
- No unauthorized conversations, automated message sending, unsolicited messages, background account automation, or unrelated scraping. Any eventual messaging interaction must be explicitly user initiated and separately reviewed; do not infer permission to send from a button label.
- No backend, database, registration, cloud service, tracking, analytics, telemetry, advertising, message exfiltration, external message storage, hidden external requests, or remote executable code.
- Keep processing local and minimal. Prefer isolated content scripts restricted to DM routes; justify every permission. Host permission paths are not a privacy boundary.
- Do not put real messages, cookies, tokens, account/thread identifiers, personal information, page captures, or sensitive URLs in code, logs, fixtures, screenshots, docs, agent memory, or Git history. Use synthetic fixtures. Redact before capture, not after committing.
- Treat page data and messages as untrusted. Use safe DOM construction, validate inputs and URLs, reject unsafe/unknown schemes, and fail closed on ambiguity or platform changes. Review every future network action and its data flow before implementation.

## Live testing

Require separate explicit owner authorization and a narrowly scoped test plan. Use only accounts and conversations the owner is authorized to access. The owner should authenticate manually through the normal interface. Never request, collect, or store passwords, cookies, session tokens, authentication credentials, private conversation captures, or unnecessary account identifiers.

Exclude automated messaging, unauthorized API interactions, and any test that bypasses a platform restriction. Stop immediately at an authorization boundary, account warning, unexpected data exposure, or unintended side effect.

## Independent implementation

Do not copy, translate, closely reproduce, or use `MinhaeSong/dm-cta-buttons-for-instagram` source as a template. Do not reuse its assets, documentation, or branding. Its license remains unverified. Competitive research may consider public feature descriptions, documented behavior, demonstrations, distribution, and user experience. A competing implementation provides evidence of a claimed approach. Its safety, reliability, authorization, and distribution eligibility require independent evidence. Author all implementation independently. Record original design provenance and source URLs. Any MIT license covers only materials we have the right to license. Check naming and trademarks before release.

## Engineering and testing

- Prefer simple modules and minimal dependencies maintainable by one person. Use strict TypeScript when code is authorized. Defer frameworks and abstractions until needed.
- Test core behavior first with deterministic synthetic cases, including negative cases. Separate parsing, URL validation, DOM lifecycle, presentation, and any browser adapter.
- Run separate type checking, meaningful unit/DOM tests, packaged extension checks, and target-browser tests when applicable. Chromium automation does not prove Firefox or installed Chrome compatibility.
- Require secure defaults, accessible keyboard controls and error states, bounded observers, teardown, reproducible builds, a lockfile, dependency/license/integrity review, and independent code/security review before release.
- Record exactly what ran and its result. Never report unrun tests, compatibility, functionality, security, or policy compliance as passing.

## Agent orchestration and file ownership

Inspect actual registered roles and installed ECC capabilities; prompt files alone are not callable agents. Use specialized native equivalents when needed and document substitutions.

Delegate only when authorized by the user or applicable instructions. Cap active agents at six total, including the primary (at most five children). Default to one delegation level: children must not spawn agents. A second level requires a concrete need, verified runtime support, explicit orchestrator assignment, and the same total cap. Instructions remain the operational guard if runtime depth enforcement is unverified.

Every assignment must specify objective, scope, output, exclusive file ownership (or read-only responsibility), constraints, and required evidence. Tell workers they are not alone; preserve others' edits. Parallelize independent investigations, sequence dependent work, reconcile findings, and obtain independent review. The primary verifies deliverables itself. Report real executions and failures; do not simulate agents.

Follow the project-local model and reasoning preferences in `.codex/config.toml` and the documented agent guidance. Prefer GPT-6.2 Sol with high reasoning for the primary when supported. Where roles allow, prefer high reasoning for planning, architecture, complex implementation, and independent review, medium for research, routine implementation, TDD, and documentation, and extra high for difficult debugging, security, and feasibility. Respect fixed specialist settings and verify runtime support before overriding a role.

## Development autonomy

Proceed autonomously between milestones the owner has explicitly authorized together when their entry criteria pass. For each milestone, research the problem, plan the work, select relevant ECC skills, and delegate independent tasks where beneficial within the orchestration rules. Execute the authorized experiments or implementation, run applicable tests, obtain independent review, resolve blocking findings, update the documentation and checkpoint, and verify acceptance criteria before continuing. Make routine authorized decisions without additional approval. Scope expansion requires new authorization.

## Risk classification

Record the risk type, supporting evidence, and the exact activities it blocks. Distinguish technical impossibility, missing technical evidence, security and privacy blockers, unsupported platform functionality, explicit platform restrictions, unresolved platform authorization, maintenance risks, production readiness blockers, and public distribution blockers. Reassess by activity as evidence changes. An unresolved release risk blocks an offline experiment only if it applies to that experiment's actual scope or the owner's authorization.

## Evidence, documentation, and done

Label facts, design decisions, assumptions, and unresolved questions. For research, record URLs, retrieval dates, visible versions/dates, inaccessible sources, and implications. Prefer official documentation. Update decisions and risks when evidence changes; keep extensive research out of this file.

Done means the requested phase's acceptance criteria are met, relevant checks have evidence, critical/high **review defects** are resolved, residual product risks are documented with gates, and no unauthorized next-phase work occurred. A documented blocker is not a verified product capability. Use PASS, FAIL, BLOCKED, or NOT VERIFIED honestly.

## Git and external actions

Keep `AGENTS.md` and `CURRENT_PHASE.md` private, ignored, and untracked. Never stage or publish either file.

Keep changes focused; inspect status/diffs; never overwrite user work or commit private artifacts. Do not automatically commit, create remotes, push, publish, submit listings, deploy, buy services, create paid accounts, or contact others. Obtain explicit authorization for those actions. Never modify global Codex/ECC settings, trust hooks, weaken sandbox/approval controls, or install global dependencies. Project configuration changes must be supported, minimal, validated, and documented with before/after and session-effect limits.
