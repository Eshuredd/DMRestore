# ADR 0001: Phase 1 foundation and conservative feasibility gates

- **Date:** 2026-12-05 (America/Los_Angeles)
- **Status:** accepted for the foundation; technology/implementation choices remain provisional
- **Decision owner:** project owner request; primary orchestrator reconciles evidence and independent review

## Context

The repository began empty on `main`. Missing Instagram DM controls are an unverified problem report. Browser documentation proves that extensions can edit a DOM; it does not prove that omitted CTA data is accessible or that restoring a particular control is permitted. Current live Meta terms could not all be retrieved. The owner explicitly limited this task to foundation work.

## Decision

Deliver project instructions, environment/agent reports, preliminary technology/policy research, roadmap, risks, verification strategy and local Codex defaults. No extension, live probes, scaffolding, dependency installation, or distribution in this phase.

Use registered native agents for independent environment, architecture and policy investigations, then independent review; document ECC prompt/role substitutions. Keep at most six agents active including primary; default to one delegation level through instructions. Do not mistake stale ECC example settings for supported runtime configuration.

Prefer strict TypeScript, plain CSS and content-script isolation if feasibility passes. Evaluate WXT against a minimal build; defer React and background code. Plan Vitest plus separate type checking and bundled-Chromium Playwright tests, with separate real-browser verification. Avoid undocumented APIs, bridges or data interception by default. Require a supported permitted path and classify non-URL interactions separately.

Plan MIT licensing only for original/rightfully licensed work. Do not consult or reuse the comparable repository's source, assets, docs, or branding. Maintain original fixtures and decision provenance.

Use only verified, minimal project-local Codex model/reasoning/concurrency defaults; preserve all global settings, hook trust, permissions and sandbox controls. Record effective-value/restart limitations in the agent report.

## Alternatives and consequences

Implementing immediately would turn unknown feasibility/policy into code assumptions, so it is deferred by the owner's scope. A full React extension template adds unproven UI/dependency needs. A private-API approach conflicts with the initial constraints and has no established authorization. A DOM-only URL subset may be narrower than the owner's eventual goal; if even that subset lacks sufficient data or permission, stop or redefine the product.

Foundation completion does not resolve the product's high risks. Each phase has its own acceptance gate and explicit authorization. The solo-maintainer constraint favors small modules, original deterministic fixtures and dependencies introduced only for demonstrated needs.

## Provenance and review

Primary sources and dates are recorded in [technology evaluation](../technology-evaluation.md) and [policy research](../policy-research.md). Local commands and actual agent results are in [environment report](../environment-report.md) and [agent capabilities](../agent-capabilities.md). See [independent review](../independent-review.md) for findings and dispositions, and [completion report](../phase-1-completion-report.md) for executed verification. No competitor implementation served as a design source.
