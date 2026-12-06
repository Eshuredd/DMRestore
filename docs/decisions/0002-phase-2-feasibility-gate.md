# ADR 0002 — Phase 2 feasibility gate

Date December 5, 2026 Pacific. Accepted as the Phase 2 gate decision after [independent review](../phase-2/independent-review.md).

## Context

The product seeks to restore missing Instagram Web DM controls. Meta documents web/desktop unavailability for the reviewed template and quick reply formats. Sender-side APIs document a business integration. The investigation found insufficient evidence of a supported recipient source for a useful eligible missing URL or permission for the proposed local processing. Compare the six [gate dimensions](../phase-2/feasibility.md).

## Decision

Record **BLOCKED** for the overall research candidate. Exclude documented unavailable actions and unverified stateful actions. An already visible eligible direct URL remains a research hypothesis. No product scope or technology is selected. Phase 3 requires reopening the gate with enough evidence to justify GO or NARROW.

## Alternatives and consequences

- **GO.** Rejected because no supported action/data source and authorization were established for the original product.
- **NARROW.** An already-operable link has a native path. Reconsider a visible URL aid only with proven recipient benefit and a permitted data contract.
- **STOP.** Applies to the documented unsupported classes under current constraints. A potentially useful eligible visible-link case remains unresolved, so use BLOCKED for the overall decision.

The next input is a documented permitted recipient surface and action path. If warranted, use a separately approved [manual observation plan](../phase-2/observation-plan.md) for a controlled comparison. A documented absence of any permitted useful case would favor STOP. See [risk register](../risk-register.md).
