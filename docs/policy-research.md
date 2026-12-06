# Preliminary privacy, security and platform policy research

Researched **2026-12-05, America/Los_Angeles**. This is a preliminary engineering risk assessment, not a legal opinion or platform/store approval. No live Instagram testing, account data, competitor source, or extension behavior was used as evidence.

## Verified store requirements and design implications

**Chrome:** local processing still counts as data handling; personal communications and website content are user data. Disclose actual handling, including transient local use. A privacy policy must be linked in the developer dashboard. The FAQ requires an affirmative in-product action before handling; a listing alone is insufficient. [User Data FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq).

The disclosure policy separately specifies prominent disclosure and informed consent before installation. Plan both pre-install disclosure and affirmative in-product consent before any message-related processing; resolve exact timing/application with current store guidance before submission. This design recommendation is conservative, not a verified approved consent flow. [Disclosure Requirements](https://developer.chrome.com/docs/webstore/program-policies/disclosure-requirements).

Privacy statements must reflect actual data fields, purposes, retention and recipients. Limited Use constrains use/transfer and requires an accurate public statement. Minimum permissions apply to implemented features, not speculative future needs. MV3 executable behavior must be packaged and reviewable. [Privacy Policies](https://developer.chrome.com/docs/webstore/program-policies/privacy), [Limited Use](https://developer.chrome.com/docs/webstore/program-policies/limited-use), [Use of Permissions](https://developer.chrome.com/docs/webstore/program-policies/permissions), [MV3 Requirements](https://developer.chrome.com/docs/webstore/program-policies/mv3-requirements).

**Firefox:** Mozilla requires narrow permissions, self-contained code, reviewable source and reproducible build instructions for generated packages. Remote code and relaxing site security headers are prohibited. Policies cover listed and self-distributed add-ons. Reviewers need functional testing information and may need an account; a safe reviewer-access plan is unresolved. Mozilla defines transmission around handling outside the add-on/local browser. [Add-on Policies](https://extensionworkshop.com/documentation/publish/add-on-policies/).

Mozilla's built-in consent guide says new extensions have required manifest data declarations since November 3, 2025. It describes `browser_specific_settings.gecko.data_collection_permissions.required: ["none"]` when applicable. Do not declare this before measuring the shipped flows, including intentional link navigation. Personal communications are excluded from implicit consent when transmitted. Built-in support starts at desktop Firefox 140 and Android 142; older-version support changes the plan. [Built-in data consent and taxonomy](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/).

Chrome and Firefox permission grants, store disclosures and user consent do not establish Meta authorization. Store approval is an external decision and remains NOT VERIFIED.

## Instagram and Meta: evidence and retrieval gaps

Direct retrieval of current Instagram Terms, Meta Platform Terms and Developer Policies failed. Automated Data Collection Terms redirected to a blocked Facebook login page. No login, workaround or access-control bypass was attempted. Their exact current text, effective dates and applicability remain NOT VERIFIED.

A Meta-authored Q3/Q4 2025 report, dated April 1, 2026 and [listed by California DOJ](https://oag.ca.gov/ab587/submissions), reproduces Instagram Terms in Appendix B, §4.2: unauthorized automated access/collection is restricted even while logged in; modification/reverse engineering and overriding technological access controls are also addressed. Section 6 addresses access restriction/disablement. These are historical retrieved clauses, not proof of unchanged current terms or a legal conclusion about local UI modification. [Meta report, Appendix B](https://oag.ca.gov/sites/default/files/Meta%20California%20AB%20587%20Terms%20of%20Service%20Report%20-%20Q3_Q4%202025%20%282%29.pdf/Meta%20California%20AB%20587%20Terms%20of%20Service%20Report%20-%20Q3_Q4%202025%20%282%29.pdf#page=22).

The first investigation used the older Q1/Q2 2025 filing; final independent review identified this newer official source and the primary verified/replaced the citations. The older direct link also failed for the reviewer, so it is not the final citation.

A November 1, 2025 Instagram Terms capture in a USPTO filing corroborates restrictions; it is another historical record. Meta's January 2021 enforcement announcement concerns covert scraping by extensions; it establishes risk for that conduct, not an automatic conclusion about DMRestore. [USPTO filing](https://ttabvue.uspto.gov/ttabvue/ttabvue-91293995-OPP-17.pdf#page=154), [Meta enforcement announcement](https://about.fb.com/news/2021/01/combating-scraping-by-malicious-browser-extensions/).

Retrieved official Instagram Platform documentation describes permissioned professional-account APIs using platform-issued credentials. No general personal-inbox authorization was identified there. This is a scope observation, not proof that every possible approved route is absent. DMRestore must not acquire session credentials or assume an internal endpoint is permitted because the site uses it. [Platform overview](https://developers.facebook.com/documentation/instagram-platform/overview), [Instagram Login messaging](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/messaging-api), [Graph Conversation v27.0](https://developers.facebook.com/docs/graph-api/reference/conversation).

## Safe design constraints

The source material does not establish that a missing control is a bug rather than a deliberate limitation. Require evidence of a supported, permitted action path before live implementation. Treat unavailable, gated, disabled and ambiguous actions as unavailable. Browser access to a session, data visible to the user, and an explicit click each have different scope from platform permission. Absence of an express prohibition is not approval.

Minimize even ephemeral access to message text, identifiers, accessibility labels and thread URLs; they can be personal information. Keep only current-view structural/action state needed for a permitted feature, clear it promptly, and avoid full-message parsing if unnecessary. No persistence of messages/identifiers, diagnostic page dumps, clipboard exports, profile captures, remote assets, hidden requests, analytics, session extraction or network interception. Never send real DM data to an agent or third-party service.

Treat URLs and page content as hostile. Use explicit safe-scheme rules and original controls; do not invent action targets, copy proprietary assets, trigger hidden requests, prefetch links, or send messages. Future user-driven navigation/network actions require a data-flow review; local computation does not make the destination's receipt of an identifying URL disappear. Fail closed on stale conversation binding and unsupported inputs.

## Questions and gates for later phases

1. Obtain the governing current Instagram/Meta terms through an authorized public/legal review route; assess the exact proposed local behavior and any necessary permission. Do not equate archived clauses with current clearance.
2. Establish why each absent control is eligible for restoration, what data is actually accessible without forbidden collection, and whether a supported permitted action path exists. A private API workaround is not an approved fallback.
3. Classify URL navigation separately from postbacks/quick replies/message actions. Exclude any behavior requiring automated sending, account automation or bypass.
4. Compare temporary user activation, DM-scoped injection and host grants, including SPA transitions and exact consent/data fields. A host permission path is not an access boundary.
5. Confirm Chrome consent timing, privacy/Limited Use text and submission declarations against the final build; confirm Mozilla taxonomy/minimum versions.
6. Prepare a reviewable, reproducible package and authorized reviewer workflow without sharing personal credentials or private conversations. Synthetic demos cannot prove live compatibility or satisfy every reviewer access requirement.
7. Determine applicable jurisdiction/data-protection obligations and trademark/branding clearance before distribution. No exhaustive legal-jurisdiction analysis was performed in Phase 1.

Unsettled questions block dependent live implementation/distribution, not further explicitly authorized synthetic research. They remain product risks rather than defects concealed by a foundation PASS.

## Source ledger

All sources below were attempted/read on 2026-12-05 Pacific. Dates are visible document dates, not guarantees of current legal effect. Living sources must be refreshed before dependent work.

| Source | Retrieved version/date and status |
| --- | --- |
| Chrome FAQ (linked above) | Retrieved; footer April 23, 2016 UTC; some text reflects later requirements, so footer is not a complete version history |
| Chrome Privacy, Disclosure, Limited Use, Permissions (linked above) | Retrieved; visible November 1, 2022 UTC |
| Chrome MV3 Requirements (linked above) | Retrieved; visible April 3, 2024 UTC |
| Firefox Add-on Policies (linked above) | Retrieved; visible December 1, 2026 |
| Firefox built-in data consent guide (linked above) | Retrieved; visible October 18, 2026 |
| Meta California DOJ report (linked above) | Retrieved PDF; Q3/Q4 2025 reporting period, report date April 1, 2026; Appendix B §4.2; reproduced Instagram Terms have no separately established effective date |
| USPTO Terms capture (linked above) | Retrieved filing; capture dated November 1, 2025 |
| Meta enforcement article (linked above) | Retrieved; January 2021 |
| Instagram Platform overview/messaging | Retrieved; no update/effective date established in fetched text |
| Graph Conversation reference | Retrieved; v27.0 displayed |
| [Live Instagram Terms](https://help.instagram.com/termsOfUse) | Inaccessible in available retrieval tools; locale/help variants failed |
| [Live Meta Platform Terms](https://developers.facebook.com/terms/) | Inaccessible; current text/date NOT VERIFIED |
| [Meta Automated Data Collection Terms](https://www.facebook.com/legal/automated_data_collection_terms) | Redirected to blocked login; archive attempt yielded no usable text |
| [Meta Developer Policies](https://developers.facebook.com/policy/) | Inaccessible |
| [Third-party Meta terms snapshot](https://tosdiff.org/document/274/snapshot/611/) | Reachable snapshot September 26, 2026; corroboration only, not relied on for current clearance |
