# Installation, judge access and recovery

## Verified judge release

Forge reported **LotZero-Judge 2.9.0** deployed to production on **2 December 2026**. All three existing Jira installs were listed as **Up-to-date** on major version 2; the listing does not show minor or patch versions. See the [production release receipt and comparison](FOLLOW_UP_COMPARISON.md), [deployment listing](forge-production-deploys-2026-12-02.txt), and [installation listing](forge-production-installs-2026-12-02.txt).

The judge edition is shared for Jira Cloud. The provider is Himanshu Jha / LotZero, and the [privacy policy](https://gist.github.com/himanshu748/5fdad6ed1e6daf7f159c39f6ddcfbb58) explains retention and access. The separate Marketplace edition is not the judge installer.

## Install the judge edition

1. As a Jira Cloud site administrator, open the [LotZero-Judge installation link](https://developer.atlassian.com/console/install/f2443992-e1df-4ee4-b6ee-50abce811c9b?signature=AYABeCHj1xyDGh4AfiSaxSskT%2FUAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBXV32g4gUJV52G1pXsnZE3QAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDKV6sAADMKdtSrzWiQIBEIA74axB1UJGh1OPgRBtBpzU2As6xxCAITs2rxAICvyZf3xOT46J5O%2B%2BuqEHtGXyS6mUIIvBu5YaGJAuVucAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgEDdp0xItlstkI4SFopCqdvAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMtplsX64S7IKbfCKIAgEQgDt%2FSDizjG4YpEMiweej9w3NO5T2Oc7UvB7cw0LBUHFbIXuMZ%2BL3qo0U50BKUBIy82DSnFhDQHpsFBCa1AAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAWA%2Fd5iR%2F8ZpgLRrmYynqnMAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAwQ8YAc3i%2F6Bph5lK0CARCAO7%2FPff%2B813Q30KDsJMkp1N4fitq2Qrh8Ti2jtT7eq0gYG9ssy0BjUeh4m4tzwkyP2wNi%2FWS%2FVmRmqvNkAgAAAAAMAAAQAAAAAAAAAAAAAAAAANZV5P5h3c%2B9wSNcCo2oQGr%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADIaJlqkiEl%2FKLsNHSB0DRT%2BQ4UVQ9EOAAzXOVwGIpgNqXQoQajSlcCKLK5r6R70FFfgAq2V2ELXMtpU7XTFl6jBjNg%3D&product=jira). Choose **Get app**, select a test site you administer, and review the Jira read/write and app-storage permissions. Use your own test site for judging rather than relying on access to a previous verification site.
2. Open a test project's **LotZero** page. Use a project with an ordinary non-subtask Task type, description and labels enabled, and defaults for extra required fields. Avoid automations that could treat rehearsal tasks as operational actions.
3. As a project administrator, choose **Run Northstar sample (synthetic)** on **Home**. **Rehearsal** opens on lot `ING-A19`. Start with the failed shipment-destination check for `SHIP-002` and inspect the selected path `ING-A19 → BATCH-101 → FG-101 → SHIP-002`.
4. In **Rehearse**, compare a simulated control, such as quarantining `WH-NORTH`. Review the comparison before adding the control. It does not change stock or undo historical shipments.
5. In **Follow-up**, save the rehearsal. Review proposed Jira Tasks, reports and comparison tools for that saved revision. Nothing is preselected for issue creation: select a proposal and approve the exact project, issue type and content only if you want a test issue.
6. To compare corrected records, choose **Rerun with corrected sample records**, confirm replacing the active work, then save the rerun. Follow-up selects the original saved rehearsal as the baseline in that session. The [production receipt](FOLLOW_UP_COMPARISON.md) records `shipment-destination: FAIL → PASS`. A passing check and a shipment association are not safety conclusions. If needed after a reload, select a compatible saved baseline manually.
7. Use **View or copy export** to inspect the saved JSON, Markdown or CSV. If a download is blocked, select the report text to copy or save it. [Native file delivery and clipboard verification](DEVELOPMENT_2_11_VERIFICATION_2026-11-17.md) documents the development build separately. Fresh-install and denied-user acceptance were not rerun for the December production release.

## Optional Rovo analyst

Rovo is not required for the trace, deterministic checks or saved report. On a Rovo-enabled Jira tenant, open a saved rehearsal in **Follow-up**, choose a question in the analyst handoff and supply the app-generated project key, snapshot ID and full revision to **Recall rehearsal analyst**. Do not substitute a short fingerprint or ask the agent to assume the latest rehearsal.

The [December native chat receipt](evidence/native-rovo-2026-12-02.md) records an explanation of the saved shipment-destination failure with `SHIP-002`, `EV-MASTER` and check counts. It is one chat result, not an independent action trace or proof of model reliability. Compare the answer against the deterministic report. The analyst is read-only: it cannot create Tasks, change records, contact anyone or hold stock.

If Rovo is unavailable, continue in the saved report. LotZero does not activate Rovo or require its own API key, external connector or Marketplace listing. See the [submitted video](https://www.youtube.com/watch?v=Z7zlvTNkD2A) for the demonstration.

## Maintain the registered editions

Check existing CLI authentication with `npm run forge -- whoami` before performing any authorized owner maintenance. Do not paste a token into chat, source, evidence or shell history.

Do not re-register, switch editions or deploy the working manifest. It retains historical MCP development declarations. The owner-only production checklist in [RELEASE_CHECK.md](../RELEASE_CHECK.md) starts from a reviewed, isolated `--judge-release` export containing the Jira page and read-only Rovo analyst and omitting MCP. Any installation still needs its site administrator's scope consent. This guide does not authorize a production or Marketplace release.

## Storage and reset

Dataset changes require project administration; drill reads/saves require project Browse access. Snapshots and audit records request 90-day TTL with provider deletion delay; current dataset and action claims/receipts persist until reset. Native dataset and saved-snapshot persistence have been observed across reload. Provider TTL expiry and deletion lifecycle have not been time-tested. The independent installation began empty and did not contain the original receipt; adversarial cross-installation and denied-user tests remain unverified.

Export records first. **Activity & data controls → Delete LotZero workspace data → type DELETE → Delete data** removes the project's app data. Created Jira issues and downloaded exports remain under their independent retention policies. A reset-in-progress marker blocks new mutations after partial deletion; repeat the confirmed deletion to resume. Reset and interrupted-reset behavior have automated tests; do not claim native deletion was exercised merely from those tests.

## Interrupted Jira writes

A confirmed issue returns its saved receipt on retry. **Check saved receipt** uses the same retry route with an existing-receipt guard: it refuses to request a new Jira issue if the saved creation receipt is missing. A definite HTTP rejection allows a new explicit approval attempt. An unknown result is not automatically repeated: search Jira for the exact `lotzero-…` marker shown in the receipt, inspect the issue, and have a source-project administrator enter its key in **Verify existing issue**. The server reads Jira as the current user and accepts it only when the marker matches.

If no existing issue can be identified, the current version retains uncertainty and blocks reset. There is no implemented absence-proof or automatic release operation. Preserve the export/marker and investigate before a reviewed maintenance change. Do not delete claims to force a retry or treat an empty indexed search as proof of non-creation.

## Abandoned project update lock

A hard invocation termination can leave a project mutation lock. After at least five minutes, a project administrator can use **Recover abandoned lock (admin)** in the visible lock error. The resolver validates lock age and administration and retains per-action Jira claims. Reconcile any unknown receipts afterward. If recovery itself is hard-terminated, a maintenance escalation is still required. This path has automated adapter tests and remains live-unverified.

## Troubleshooting

- **App ID missing:** select the intended registered edition and verify ignored local configuration; do not fabricate an ID.
- **CLI not logged in:** local authentication is required even when the browser console is signed in.
- **Dataset changed after review:** rerun the drill; save checks the content fingerprint, not only a version string.
- **Permission denied:** ask the project administrator for the specific Browse/Administer/Create permission required.
- **Required fields or unsupported type:** choose a non-subtask Task type with description/labels enabled and defaults for other required fields.
- **Import rejected:** use the documented schema and 200 KB limit; errors do not overwrite current records.
- **Snapshot too large or history full:** export first, then explicitly reset project data. v0.1 stores at most 25 Forge snapshots.
- **Graph layout absent:** the manifest permits inline styles for validated graph positions; no unsafe script/eval permission is requested.
