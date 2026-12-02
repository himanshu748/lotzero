# LotZero Follow-up comparison

## Approval

The user requested: “Go on and make best possible entries”. In the follow-up, the user explicitly approved the LotZero plan and asked to implement the before/after comparison tied to the exact saved baseline, keeping Northstar labeled synthetic. Approval covers local implementation, testing, Chrome screenshots, and a branch push; it does not cover deployment, a Jira issue write, or a new Rovo prompt.

In a separate production follow-up, the owner replied “Go on, go deeper and win it” when asked whether to promote the merged comparison. This records the decision for the owner to execute the judge-only Forge promotion using [the release checklist](../RELEASE_CHECK.md). It is not a deployment receipt and does not approve Devpost or Vercel changes, Jira issue writes, new Rovo prompts, or distribution changes.

The owner later wrote “Do everything yourself, deployment is also yours to handle” during the release follow-up. The preceding instruction named LotZero #31 as merge-only and did not authorize a LotZero deploy. This note records the exact follow-up; it neither changes the owner-only production gate nor records a deployment.

## Judge path

1. Run **Northstar sample (synthetic)** and save the rehearsal in **Follow-up**.
2. Choose **Rerun with corrected sample records** and explicitly confirm replacing the active work. This uses the saved scenario and its simulated controls; no rehearsal is saved automatically.
3. Save the rerun. Follow-up opens the comparison against the exact originating saved rehearsal, not the latest report for that lot. Choose another compatible record from the baseline selector to compare it instead.

The originating baseline is remembered for that browser session. On reload or if the baseline is no longer available, choose a compatible saved baseline manually. The assertion changes and shipment associations are separate; they do not establish product safety or operational risk reduction. Exports use the selected baseline.
