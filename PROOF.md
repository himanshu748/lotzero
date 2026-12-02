# Judge proof

A Jira app for rehearsing a mock product recall and comparing corrections.

[Try the public walkthrough](https://lotzero-recall.vercel.app/).

[Open the Forge installation guide](docs/INSTALLATION.md#install-the-judge-edition) for the public judge install link. Installing requires Jira Cloud administrator access.

[Forge deployment listing](docs/forge-production-deploys-2026-12-02.txt) · [Forge installation listing](docs/forge-production-installs-2026-12-02.txt). These are scrubbed CLI captures, not a live status dashboard. Forge lists major version 2; the deploy command recorded 2.9.0.

| Claim | Evidence | How to verify |
| --- | --- | --- |
| The corrected rerun compares to the exact saved baseline. | [Open evidence](docs/FOLLOW_UP_COMPARISON.md) | Open Follow-up after saving the corrected Northstar rerun. The production receipt records FAIL → PASS and the matching Forge deployment. |
| The native analyst explained a saved synthetic failure. | [Native Rovo receipt](docs/evidence/native-rovo-2026-12-02.md) | Compare the cited shipment, counterexample and counts with the saved report. |

**Limits.** Northstar is synthetic. The comparison is not a safety or risk-reduction claim, and it does not create Jira issues without approval.
