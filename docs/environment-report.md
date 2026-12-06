# Environment verification report

Observed **2026-12-05, America/Los_Angeles**. Scope: local read-only probes, public documentation, no account data. Availability is a point-in-time observation, not a production-readiness certification.

## Operating system, repository and tools

| Check | Observed result | Status / limits |
| --- | --- | --- |
| OS / architecture | macOS 15.7.4, build 24G517, arm64 | PASS: `sw_vers`, `uname -m`, Python platform probe |
| Git | 2.39.5 (Apple Git-154) | PASS: `git --version` |
| Initial repository | Initialized `.git`, branch `main`, no commits, no tracked project files, no remotes | PASS: `git status --short --branch`, `git remote -v`; see final report for final status |
| Codex CLI | 0.174.0 at `/opt/homebrew/bin/codex` | PASS: `command -v codex`, `codex --version` |
| ECC | Installed/enabled `ecc@ecc` 2.2.3 | PASS: local `codex plugin list` and plugin manifest agree; remote catalog request failed DNS |
| Node.js | v26.14.0 | PASS: `node --version`; application toolchain compatibility NOT VERIFIED |
| npm | 11.21.3 | PASS: `npm --version` |
| pnpm | 11.25.0 | PASS: `pnpm --version` |
| Bun / Yarn / Corepack | Not found on inspected PATH | NOT VERIFIED elsewhere; no installation attempted |
| Python | 3.15.2 | PASS: `python3 --version`; used standard library for documentation/config probes |
| Xcode Command Line Tools | Present | Availability only; no native build run |
| Browsers | Safari 18.6 in `/Applications` | PASS: bundle metadata; no browser launched |
| Chrome / Firefox / Edge / Brave | Not found in inspected `/Applications` inventory | NOT VERIFIED elsewhere; future target-browser tests BLOCKED pending available test browsers |
| Extension CLIs / drivers | No WXT, web-ext, Playwright, Chromium, chromedriver, geckodriver found on inspected PATH | NOT VERIFIED outside inspected locations; no package execution or installation |
| Project tooling | No package.json, lockfile, dependencies, extension manifest, source, build or tests | Expected Phase 1 state; no complete stack scaffold |

Browser/CLI absence claims are scoped to inspected locations and PATH, not an exhaustive disk scan. No browser profiles, histories, cookies, authentication files, account data or live Instagram pages were read.

## Plugin availability

Local `codex plugin list` reported these installed/enabled packages:

| Package group | Version |
| --- | --- |
| documents, pdf, spreadsheets, presentations, template-creator | 26.1123.11515 |
| codex-app-tools, browser, unified-computer-use | 26.1201.41126 |
| computer-use | 1.0.1002118 |
| visualize | 1.0.130 |
| ecc | 2.2.3 |

This is the CLI's local inventory, not proof that every package tool is callable in this chat. The session's supplied skill/tool catalog is a separate live capability surface and includes other bundled/curated skills; versions can differ by surface. No plugin was installed, enabled, disabled, upgraded or removed here. Remote plugin discovery from the shell could not resolve its host; session web tools did retrieve public documents.

## ECC, agents and hooks

ECC's cache contains **328 primary `skills/*/SKILL.md` files** and **72 `agents/*.md` prompt files**, plus migrated command skills. These counts describe files, not registered agents or workflows executed. See [inventory](ecc-skill-inventory.md) and [agent capabilities](agent-capabilities.md).

Three ECC Codex role TOMLs exist: explorer and docs researcher request `gpt-6-luna`/medium; reviewer requests `gpt-6-sol`/high. Those role names are also exposed in this session's collaboration tool declaration. Native default and worker roles are available. No distinct registered planner, architect, TDD, security, E2E, build-resolver or doc-updater role was exposed.

The global configuration records ECC's single Codex SessionStart bootstrap as enabled with persisted trust/hash state. This establishes stored trust for that hook only; it does not prove execution in this chat or trust for all ECC/Claude hooks. No project hook was added, no trust granted, no hook manually invoked. Under current public docs, sandbox settings in older custom role files do not override the parent; read-only task instructions do not certify a separate enforced sandbox. Effective tools/policy govern.

## Configuration evidence and preservation

Before changes, the project had no `.codex/config.toml`. Redacted inspection of the existing global file showed `model = "gpt-6.1-sol"`, effort `high`, legacy `agents.max_threads = 6`, and `agents.max_depth = 2`; the project was already marked trusted. These are file values, not proof of the running chat's actual selected model.

Global config SHA-256 before and after investigation:

`5472674bdb5ae165eb09505009af9132abf1f4a89ac3402ed899dbe1fe498bde`

No global Codex/ECC setting or cache file was edited. The final hash recheck is recorded in the completion report. Hook state/trust was read only, not rewritten by the project work.

The running chat exposes workspace-write with protected configuration/Git paths, restricted shell networking, automatic approval review for escalations, native collaboration and web tools. No permission, sandbox or approval setting was weakened. CLI commands sometimes warned that PATH aliases could not be created because of sandbox restrictions; version/config probes still returned their documented exit statuses.

## Commands and observed diagnostic limits

- `git --version`, `git status --short --branch`, `git remote -v`: version and local empty repository verified.
- `codex --version`, `codex --help`, `codex app-server --help`, `codex debug --help`: installed version and actual flags verified.
- `codex debug models`: installed catalog includes `gpt-6.2-sol` with `low`, `medium`, `high`, `xhigh`, `max`, `ultra`; this is catalog support, not proof of every account/backend combination.
- `codex plugin list`, `codex features list`: local inventory available; current CLI labels `multi_agent` feature deprecated, so no new feature flag was copied.
- `codex app-server --strict-config --print-startup-config`: exit 0; prints version/requirements, **not effective model settings**.
- Isolated temporary `CODEX_HOME` strict-parser checks accepted the proposed model/high/concurrency configuration and accepted `agents.max_depth`; an intentionally unknown field failed with exit 1. Depth semantics were not exercised.
- Isolated app-server `initialize` → `initialized` → `config/read` returned allowlisted model/high/concurrency values. Global-home app-server exited before replying; actual global effective config via that API is NOT VERIFIED. Do not treat isolated user-layer values as verified project precedence.
- Broad documentation helper `node /Users/mac/.codex/skills/.system/openai-docs/scripts/fetch-codex-manual.mjs` failed with curl error 6 (DNS). Official web retrieval was used as fallback.

No application unit, E2E, compatibility, performance, or security tests were run because no extension exists. See the [completion report](phase-1-completion-report.md) for final local-file validation and effective project-layer probe results.
