# LotZero Follow-up comparison

## Production release receipt — 2 December 2026

- Forge reported **LotZero-Judge 2.9.0** deployed to production at 09:16 UTC. The verified judge-release export used merged commit `acdcc19fe427323b3eea345f269a499610427ec2` and excluded `rovo:mcp`. Full Forge lint reported “No issues found.”
- Forge listed all three existing production Jira installs as **Up-to-date** on major version 2, including both installs in the release checklist. No upgrades were needed.
- In signed-in Chrome on a production judge install, the corrected Northstar rerun automatically selected its exact originating saved rehearsal without manual baseline selection. The comparison labeled the records synthetic and showed `shipment-destination: FAIL → PASS`. No Jira issues were created and no new Rovo prompts were sent.

### Forge production readback — 2 December 2026

`forge deploy list -e production` (relevant row, contributor omitted):

| Date and time (UTC) | Environment | Major version | Status |
| --- | --- | --- | --- |
| 2026-12-02T09:16:16.456Z | production | 2 | Success |

`forge install list -e production` (production rows, installation IDs omitted):

| Jira site | Major version | Status |
| --- | --- | --- |
| lotzero-judge-verify.atlassian.net | 2 | Up-to-date |
| one-atlas-obka.atlassian.net | 2 | Up-to-date |
| codegeist26-judge-dev-jha.atlassian.net | 2 | Up-to-date |

The list commands show the major version only. The release command reported 2.9.0.

## Judge path

1. Run **Northstar sample (synthetic)** and save the rehearsal in **Follow-up**.
2. Choose **Rerun with corrected sample records** and explicitly confirm replacing the active work. This uses the saved scenario and its simulated controls; no rehearsal is saved automatically.
3. Save the rerun. Follow-up opens the comparison against the exact originating saved rehearsal, not the latest report for that lot. Choose another compatible record from the baseline selector to compare it instead.

The originating baseline is remembered for that browser session. On reload or if the baseline is no longer available, choose a compatible saved baseline manually. The assertion changes and shipment associations are separate; they do not establish product safety or operational risk reduction. Exports use the selected baseline.
