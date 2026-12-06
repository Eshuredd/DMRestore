# Preliminary privacy, security and platform policy research

## Phase 2 source refresh

Retrieved December 5, 2026 Pacific. This section updates the Phase 1 record below. The findings describe particular documented formats and surfaces. They leave live account behavior and extension authorization **NOT VERIFIED**.

| Source and version | Verified scope and consequence |
| --- | --- |
| [Meta Instagram Messaging button template](https://developers.facebook.com/documentation/business-messaging/instagram-messaging/button-template) and [changelog](https://developers.facebook.com/documentation/business-messaging/instagram-messaging/changelog/) | The format-specific page explicitly excludes web. Its sender example shows Graph v13.0. The changelog entry of September 12, 2023 describes sender support for URL and postback buttons. The page describes an in-app browser for URL buttons and a business webhook for postbacks. Sender availability and web unavailability coexist. This is affirmative evidence against treating missing instances of this template as a general rendering bug. It does not establish how all other visible URL controls behave. |
| [Meta Instagram Messaging generic template](https://developers.facebook.com/documentation/business-messaging/instagram-messaging/generic-template) | Web explicitly unavailable. Sender docs describe cards and carousels, with URL or postback actions. The current request example header identifies Graph v27.0 and an older example still shows v10.0. The format's web caveat is independent of those example versions. |
| [Meta Instagram Messaging quick replies](https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/quick-replies) | Desktop explicitly unavailable. A native tap posts a message and triggers the sender's messages event. The retrieved sender example uses a version placeholder. |
| [Meta Instagram Platform overview](https://developers.facebook.com/documentation/instagram-platform/overview) and [Instagram Messaging private replies](https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies) | Professional account scopes, approved login and permissioned business features. The format-specific private-replies page documents a single initial message under its comment and timing conditions, with follow-up dependent on the recipient responding. The reviewed docs did not establish a consumer recipient extension contract or grant. |
| [Manychat buttons](https://help.manychat.com/en/articles/17741907-buttons), [quick replies](https://help.manychat.com/en/articles/17742023-quick-reply-buttons), [Auto-DM links from comments](https://help.manychat.com/en/articles/17742037-quick-automation-auto-dm-links-from-comments) | Vendor-side descriptions distinguish immediate URL navigation from replies and automation actions. The October 29, 2026 auto-DM guide distinguishes an optional Opening DM from later link delivery. If the link was never delivered, the first message cannot supply it. These are workflow possibilities, and the configuration of any particular flow is unknown. |
| [Manychat desktop reports](https://community.manychat.com/general-q-a-43/users-not-seeing-link-boxes-in-dm-10302) and [quick reply reports](https://community.manychat.com/general-q-a-43/quick-reply-buttons-are-still-not-appearing-7410) | Conflicting anecdotes report desktop visibility and missing controls. They lack matched formats, account settings, version and supported-surface proof. Some reported buttons could be different formats. [Manychat's buy-button examples](https://help.manychat.com/en/articles/17741935-how-to-use-the-buy-button-on-facebook-messenger-and-instagram-dm) illustrate vendor-specific desktop/mobile displays, outside this product's scope. |
| [Manychat referral trigger](https://help.manychat.com/en/articles/17741984-instagram-ref-url-trigger) | Documents another specific desktop limitation. A referral trigger and an in-message URL button serve different purposes. |
| [Instagram terms](https://help.instagram.com/termsOfUse), [Meta platform terms](https://developers.facebook.com/terms/), [developer policies](https://developers.facebook.com/policy/), [automated data collection terms](https://www.facebook.com/legal/automated_data_collection_terms) | The live terms and policies were inaccessible in available public retrieval. Automated data terms redirected to a blocked login. No account workaround was attempted. Current effective text and application remain NOT VERIFIED. The Instagram Login variants for individual template/quick-reply pages also failed. The retrieved Business Messaging format pages above provide direct scoped evidence. |
| [California DOJ filings](https://oag.ca.gov/ab587/submissions) | April 1, 2026 Meta Q3/Q4 2025 report remains the latest Meta filing identified in the index. Its reproduced Instagram conditions on automated access, modification and access restrictions are dated evidence. See the Phase 1 source ledger for the PDF and corroboration. |
| [Chrome Web Store consolidated policies](https://developer.chrome.com/docs/webstore/program-policies/policies?hl=en), [data FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), [MV3 rules](https://developer.chrome.com/docs/webstore/program-policies/mv3-requirements) | Local processing still requires disclosure. The consolidated policy states consent before installation, and the FAQ specifies affirmative in-product consent before handling. The standalone disclosure URL was inaccessible in one refresh route, so the consolidated page supplies the policy text. Use narrow grants and packaged behavior. Exact approved consent flow and review outcome remain open. |
| [Firefox Add-on Policies](https://extensionworkshop.com/documentation/publish/add-on-policies/) and [built-in consent](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/) | Policies dated December 1, 2026 and guide dated October 18, 2026. Document scopes, minimal access, reviewable source, no remote code, and data disclosures. New submissions require built-in declaration under the documented November 3, 2025 timetable. Its taxonomy and local processing/transmission distinctions need an actual data-flow review. |

The live terms gaps are independent of user consent and browser store review. A permitted URL-only candidate would need a supported visible source, an eligible action, and a documented basis for automated local processing. No published recipient integration meeting those requirements surfaced. Future user-visible link navigation may disclose a destination URL to its host even with reduced referrer leakage. Exposure, consent, jurisdiction and reviewer access must be assessed against the actual build before distribution.

## Phase 1 research record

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
