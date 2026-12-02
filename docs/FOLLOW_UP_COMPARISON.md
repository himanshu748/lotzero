# LotZero Follow-up comparison

## Approval

The user requested: “Go on and make best possible entries”. In the follow-up, the user explicitly approved the LotZero plan and asked to implement the before/after comparison tied to the exact saved baseline, keeping Northstar labeled synthetic. Approval covers local implementation, testing, Chrome screenshots, and a branch push; it does not cover deployment, a Jira issue write, or a new Rovo prompt.

## Judge path

1. Run **Northstar sample (synthetic)** and save the rehearsal in **Follow-up**.
2. Choose **Rerun with corrected sample records** and explicitly confirm replacing the active work. This uses the saved scenario and its simulated controls; no rehearsal is saved automatically.
3. Save the rerun. Follow-up opens the comparison against the exact originating saved rehearsal, not the latest report for that lot. Choose another compatible record from the baseline selector to compare it instead.

The originating baseline is remembered for that browser session. On reload or if the baseline is no longer available, choose a compatible saved baseline manually. The assertion changes and shipment associations are separate; they do not establish product safety or operational risk reduction. Exports use the selected baseline.
