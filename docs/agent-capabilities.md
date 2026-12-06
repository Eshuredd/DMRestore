# Agent capabilities and local configuration

Verified 2026-12-05 (America/Los_Angeles). Evidence comes from this session's actual tool declarations, executed subagents, local ECC files, installed CLI diagnostics, and current official documentation. Treat those as distinct surfaces.

## Registered roles and substitutions

| Requested equivalent | Actually available / recommended mapping | Phase 1 execution |
| --- | --- | --- |
| Planner | Native default/worker with planning assignment; ECC `planner.md` is a prompt file | Primary synthesized roadmap; no dedicated planner spawned |
| Architect | Native default/worker; ECC `architect.md`, `code-architect.md` are prompt files | B `docs_researcher` researched preliminary design; primary reconciled |
| Explorer | Registered `explorer`, fixed `gpt-6-luna`/medium | A executed |
| Documentation researcher | Registered `docs_researcher`, fixed `gpt-6-luna`/medium | B executed |
| TDD guide | Default/worker with TDD assignment; ECC `tdd-guide.md` exists | Not needed/run: no product code |
| Code reviewer | Registered `reviewer`, fixed `gpt-6-sol`/high | D executed independent reviews |
| Security reviewer | Default/worker with security assignment, or registered reviewer with fixed-model limit; ECC `security-reviewer.md` exists | C native default `gpt-6.2-sol`/xhigh researched policy/security; D reviewed constraints at fixed high |
| E2E runner | Default/worker with verified tooling; ECC `e2e-runner.md` exists | Not run: no extension/test browser |
| Build error resolver | Default/worker on concrete failure; ECC `build-error-resolver.md` exists | Not run: no build |
| Documentation updater | Default/worker or `docs_researcher`; ECC `doc-updater.md` exists | Primary authored documents |

Only `explorer`, `docs_researcher`, `reviewer`, `default`, and `worker` are registered in the current native spawn interface. ECC's 72 prompt files are not 72 callable native agent types. Its three `.codex/agents/*.toml` role files match the registered specialized names, but tool declarations are authoritative for current invocation. No simulated agent work is counted.

## Actual execution ledger

| Agent / registered type | Responsibility and ownership | Contribution and evidence |
| --- | --- | --- |
| A `/root/environment` / explorer | Read-only local environment/config investigation; later owns only a temporary allowlisted probe outside repo | Returned version/plugin/skill/hook/model findings, parser negative control, isolated config/read result, browser inventory. No repo or global writes. |
| B `/root/architecture` / docs_researcher | Read-only browser/stack research | Returned official browser/WXT/testing findings and feasibility gates; no source/scaffold work. |
| C `/root/policy` / default | Read-only privacy/security/terms research; explicit Sol/xhigh override, no-history fork with scoped brief | Returned official store-policy evidence, failed live-terms retrievals, archived Meta evidence and unresolved authorization risks. |
| D `/root/review` / reviewer | Read-only independent review after A/B/C; final artifact review on follow-up | Independently confirmed key local facts and policy/permission claims; challenged five uncertainty categories. See [review record](independent-review.md). |
| Primary `/root` | Sole ownership of repository docs/config, reconciliation and verification | Independently checked versions, inventory, sources, hashes, documents and Git status. |

A and B were given independent read-only assignments and actually returned results; C ran concurrently. Peak observed work was primary plus three investigators (four total). D's initial pass followed A/B/C's initial results; A later performed a narrowly scoped config-probe follow-up. No nested agent was spawned. Parent explicitly established scope, evidence requirements and no-conflict ownership. This is execution evidence, not a claim of product-test execution.

## Runtime support and limitations

The tool declaration provides seven total concurrency slots, including primary. We operationally cap six total, at most five children; no six-agent load or enforcement test was run. Full-history forks inherit the parent and cannot accept model/effort overrides. No-history forks can override where allowed; C demonstrated the spawn path with `gpt-6.2-sol`/`xhigh`. Registered specialized roles fix their own models/effort, so D's requested extra-high security reasoning could not be applied to the registered reviewer. No backend response reveals a cryptographic attestation of the served model.

The installed model catalog advertises GPT-6.2 Sol and efforts `low`, `medium`, `high`, `xhigh`, `max`, `ultra`. These exact values supersede spelling such as “Extra High”; supported values depend on model/client. Preserve policy and registration restrictions.

`agents.max_depth` is **recognized by the installed 0.174.0 strict parser**, while current public configuration documentation omits it. Its nesting/enforcement semantics in this desktop runtime are NOT VERIFIED. We intentionally omit a new local depth setting and use one-level instructions in AGENTS. No unsupported depth workaround or nesting test was attempted.

ECC example configuration includes older feature/role/depth settings. Current docs label `max_threads` a legacy alias and describe `max_concurrent_threads_per_session` as the spawned-thread cap, excluding primary. Current CLI labels the `multi_agent` feature deprecated; existing collaboration works without adding it. Current custom-agent docs also say role-level sandbox/approval settings do not override the parent. Do not copy the bundled examples wholesale. [Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference).

## Local configuration change

File: `.codex/config.toml`. Previously absent. Add only:

```toml
model = "gpt-6.2-sol"
model_reasoning_effort = "high"

[agents]
max_concurrent_threads_per_session = 5
```

| Setting | Prior project value | Observed inherited file value | New project default | Evidence / limit |
| --- | --- | --- | --- | --- |
| model | Absent | Global `gpt-6.1-sol` | `gpt-6.2-sol` | Installed catalog + strict parser |
| reasoning | Absent | Global `high` | `high` | Installed catalog + strict parser |
| concurrency | Absent | Global legacy `max_threads=6` | Canonical child-thread cap `5` | Official exclusion of primary + strict parser; total-six operational convention |
| depth | Absent | Global `max_depth=2` | No new key | Parser accepts, semantic behavior NOT VERIFIED; instructions prohibit child delegation by default |
| role-specific preferences | No project role files | Three fixed registered roles | No change | Use task assignments/allowed spawn overrides; do not claim all requested role efforts applied |
| hooks / sandbox / approvals / global config | Existing values | Existing values | No change | No such keys written; global hash preserved |

The default planner/architect/complex-work high, routine/TDD/docs medium, and difficult-debug/security xhigh preferences are task-selection guidance, not additional fictitious config keys. No unnecessary agents were spawned to exercise unused roles.

## Precedence, trust and effect

Current official guidance orders CLI explicit overrides above trusted project layers (closest directory wins), then selected profile, user, cloud defaults, system, built-ins; managed requirements constrain permitted values. Existing local trust was observed, not newly granted. Local settings do not override session/model selections or managed restrictions. [Config basics](https://learn.chatgpt.com/docs/config-file/config-basic).

Parser acceptance proves supported syntax. A final isolated-home `config/read` probe used this actual repository as the working directory and deliberately different user defaults (GPT-6.1 Sol/low/three children). It returned an enabled **project** layer with GPT-6.2 Sol/high/five children as the effective allowlisted values. This verifies project-over-user precedence for the installed CLI under the test's trusted-project conditions, not the desktop's running chat.

The actual running chat's model, full global-home effective configuration, depth enforcement, and CLI-limit interaction are **NOT VERIFIED** and were not changed in place. A new trusted session/reopen may be needed for defaults; verify the model selector/config layers then. No forced restart or global change was performed. Final project-layer verification and remaining limits are recorded in the completion report.

## Skills

Applied: ECC `ecc-guide` and host `openai-docs`. Installed, relevant future candidates include `architecture-decision-records`, `typescript-patterns`, `tdd-workflow`, `security-review`, `e2e-testing`, `accessibility`, `verification-loop`, and `deployment-patterns`; they were discovered, not all invoked. See the [328-skill file inventory](ecc-skill-inventory.md). Migrated command skills and other session plugins are separate; their presence alone is not a supported runtime agent registration.
