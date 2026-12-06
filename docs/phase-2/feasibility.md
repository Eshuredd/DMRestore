# Phase 2 technical feasibility

December 5, 2026 Pacific. **Decision: BLOCKED**. The product needs a useful, supported desktop case with sufficient destination and eligibility information, plus a documented basis for recipient-side use. Neither has been established. The [independent review](independent-review.md) supports the decision. See the [capability matrix](capability-matrix.md) and [policy refresh](../policy-research.md#phase-2-source-refresh).

## What the symptom can mean

| Explanation | Evidence and consequence |
| --- | --- |
| Unsupported web format | Direct Meta format pages explicitly document the button template and generic template as unavailable on web and quick replies as unavailable on desktop. Treat those classes as unsupported in this scope. |
| Destination absent from the message or web view | A Manychat Opening DM may lead to later link delivery. Missing destination data cannot be recovered from its label. Whether any other eligible message exposes data remains unverified. |
| Deliberate platform or sender gate | Documented format limits are direct evidence. Per-account feature eligibility, opt-ins, stateful postbacks and other conditions could also explain particular cases. The cause of any individual report is unknown. |
| Account, browser, rollout or presentation differences | Community accounts conflict. The reports are not controlled across formats, browser versions, accounts or views, so they cannot identify the cause or show a supported access path. |
| Mobile and desktop behavior diverges | Meta calls out desktop limitations for specific types, and Manychat distinguishes different actions. No live matched-case comparison ran. |

The narrow research candidate is a URL already delivered and explicitly visible on an eligible desktop surface, where a user lacks an operable link. The everyday case of a working native link provides little reason to install an extension. A browser can parse and render a known URL in principle, but cannot infer absent destination data or whether an action is intentionally unavailable. The candidate needs documented source semantics, safe native handling and direct evidence of user benefit.

## Six gate dimensions

| Dimension | Status | Reason |
| --- | --- | --- |
| Technical feasibility | **BLOCKED** | General browser mechanisms are available. No supported missing-URL case and sufficient visible recipient data were established. The known web-unavailable classes fail eligibility. |
| Platform authorization | **NOT VERIFIED** | Published business API permission is attached to the sending professional-account integration. No recipient extension grant or permitted surface was identified. Current live terms retrieval remains incomplete. |
| Security and privacy | **BLOCKED** for a live scope | Candidate guardrails are documented, including minimal temporary grants, current-view checks, and no hidden access. A data-source and action contract are needed to validate the threat boundaries. |
| Product usefulness | **NOT VERIFIED** | A missing eligible visible URL might help. Already clickable links have a native path. Recovering an undelivered link or a workflow action falls outside the approved boundary. |
| Browser distribution | **NOT VERIFIED** | Documented Chromium, Firefox and Safari routes exist. No package, disclosure UX, store evaluation or real browser matrix ran. |
| Maintenance burden | **NOT VERIFIED** | A one-shot URL aid may be small if the visible source is stable. Dynamic DOM, consent and distinct browser lifecycle checks add ongoing cost. No supported selector contract, change frequency or budget is known. |

## Scope disposition

Approved product scope is empty. The research scope keeps a single already-visible direct URL affordance as a conditional candidate. Exclude reconstruction of documented unsupported templates, generic cards, quick replies, postbacks, opt-ins, send/replay paths, hidden or absent destinations, disabled/unknown actions, provider detection by guesswork, and actions requiring broad access or unintended data transfer. Leave existing native controls intact.

The [data map](browser-and-data.md) gives candidate guardrails. A separate [observation plan](observation-plan.md) describes a limited human comparison if authorized. Start with written confirmation or current official documentation for the precise source/action and platform permission. If no candidate survives, the original product can be stopped. If an eligible visible URL survives, confirm the symptom and benefit before reopening the gate. Architecture and implementation remain gated.
