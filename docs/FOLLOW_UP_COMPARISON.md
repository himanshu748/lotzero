# LotZero Follow-up comparison

## Approval

The user requested: “Go on and make best possible entries”. In the follow-up, the user explicitly approved the LotZero plan and asked to implement the before/after comparison tied to the exact saved baseline, keeping Northstar labeled synthetic. Approval covers local implementation, testing, Chrome screenshots, and a branch push; it does not cover deployment, a Jira issue write, or a new Rovo prompt.

In a separate production follow-up, the owner replied “Go on, go deeper and win it” when asked whether to promote the merged comparison. This records the decision for the owner to execute the judge-only Forge promotion using [the release checklist](../RELEASE_CHECK.md). It is not a deployment receipt and does not approve Devpost or Vercel changes, Jira issue writes, new Rovo prompts, or distribution changes.

The owner wrote “Do everything yourself, deployment is also yours to handle” at 14:35 IST, then explicitly confirmed that this delegated the LotZero production deployment. The delegation was for this release only.

## Production release receipt — 2 December 2026

- Forge reported **LotZero-Judge 2.9.0** deployed to production at 09:16 UTC. The verified judge-release export used merged commit `acdcc19fe427323b3eea345f269a499610427ec2` and excluded `rovo:mcp`. Full Forge lint reported “No issues found.”
- Forge listed all three existing production Jira installs as **Up-to-date** on major version 2, including both installs in the release checklist. No upgrades were needed.
- In signed-in Chrome on a production judge install, the corrected Northstar rerun automatically selected its exact originating saved rehearsal without manual baseline selection. The comparison labeled the records synthetic and showed `shipment-destination: FAIL → PASS`. No Jira issues were created and no new Rovo prompts were sent.

## Judge path

1. Run **Northstar sample (synthetic)** and save the rehearsal in **Follow-up**.
2. Choose **Rerun with corrected sample records** and explicitly confirm replacing the active work. This uses the saved scenario and its simulated controls; no rehearsal is saved automatically.
3. Save the rerun. Follow-up opens the comparison against the exact originating saved rehearsal, not the latest report for that lot. Choose another compatible record from the baseline selector to compare it instead.

The originating baseline is remembered for that browser session. On reload or if the baseline is no longer available, choose a compatible saved baseline manually. The assertion changes and shipment associations are separate; they do not establish product safety or operational risk reduction. Exports use the selected baseline.
