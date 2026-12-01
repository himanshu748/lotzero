import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdirSync } from "node:fs";
const evidence =
  process.env.LOTZERO_EVIDENCE_DIR ?? "evidence/first-gap-2026-11-15/browser";
mkdirSync(evidence, { recursive: true });
async function sample(page: import("@playwright/test").Page) {
  await page.goto("/");
  await page
    .getByRole("button", {
      name: "Run Northstar sample (synthetic)",
      exact: true,
    })
    .click();
}
test("one activation opens destination FAIL, SHIP-002 inspector and the supporting path", async ({
  page,
}) => {
  const errors: string[] = [];
  const external: string[] = [];
  page.on("request", request=>{if(/^https?:/.test(request.url())&&new URL(request.url()).hostname!=="127.0.0.1")external.push(new URL(request.url()).origin);});
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page).toHaveTitle(/LotZero/);
  await expect(
    page.getByRole("heading", { name: "No saved rehearsals yet" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", {
      name: "Run Northstar sample (synthetic)",
      exact: true,
    }),
  ).toHaveCount(1);
  await page.screenshot({ path: `${evidence}/home-desktop.png` });
  await page
    .getByRole("button", {
      name: "Run Northstar sample (synthetic)",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("heading", { name: "Rehearsal ING-A19", exact: true }),
  ).toBeVisible();
  const selected = page.locator(".finding-row.selected");
  await expect(selected).toContainText("FAIL");
  await expect(selected).toContainText("SHIP-002");
  await expect(selected).toBeFocused();
  const path = page.getByRole("region", { name: "Selected supporting path" });
  await expect(path.getByRole("heading")).toHaveText("From source to SHIP-002");
  await expect(path.getByRole("button")).toHaveCount(4);
  await expect(
    page
      .getByRole("complementary", { name: "Selected record evidence" })
      .getByRole("heading", { name: "SHIP-002", exact: true }),
  ).toBeVisible();
  await expect(page.getByLabel("Rehearsal status")).toContainText(
    "3 lots · 4 shipments · 0 PASS · 3 FAIL · 2 UNKNOWN",
  );
  for (const locator of [
    selected,
    path,
    page
      .getByRole("complementary", { name: "Selected record evidence" })
      .getByRole("heading", { name: "SHIP-002", exact: true }),
  ]) {
    const box = await locator.boundingBox();
    expect(box!.y + box!.height).toBeLessThan(1000);
  }
  const a11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(a11y.violations).toEqual([]);
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
  await page.screenshot({ path: `${evidence}/rehearsal-desktop.png` });
  await path
    .getByRole("button", { name: "Inspect BATCH-101", exact: true })
    .click();
  await expect(path.getByRole("heading")).toHaveText("From source to SHIP-002");
  await expect(
    page
      .getByRole("complementary", { name: "Selected record evidence" })
      .getByRole("heading", { name: "BATCH-101", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Rehearsal navigation" })
    .getByRole("button", { name: "Rehearse", exact: true })
    .click();
  await page
    .getByRole("navigation", { name: "Rehearsal navigation" })
    .getByRole("button", { name: "Trace", exact: true })
    .click();
  await expect(path.getByRole("heading")).toHaveText("From source to SHIP-002");
});
test("Jira laptop-width viewport keeps the shipment and inspector in the first view", async ({ page }) => {
  // 1200x580 models the app space within the observed 1280x720 Jira host.
  await page.setViewportSize({ width: 1200, height: 580 });
  await sample(page);
  const path = page.getByRole("region", { name: "Selected supporting path" });
  const shipment = path.getByRole("button", { name: "Inspect SHIP-002", exact: true });
  const inspector = page.getByRole("complementary", { name: "Selected record evidence" });
  for (const target of [shipment, inspector.getByRole("heading", { name: "SHIP-002", exact: true }), inspector.getByText("Recorded destination", { exact: true })]) {
    const box = await target.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.y + box!.height).toBeLessThan(580);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: `${evidence}/rehearsal-jira-laptop.png` });
});
test("narrow first run exposes the first finding and readable path without hover", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await sample(page);
  const path = page.getByRole("region", { name: "Selected supporting path" });
  await expect(page.locator(".finding-row.selected")).toBeFocused();
  const ship = path.getByRole("button", {
    name: "Inspect SHIP-002",
    exact: true,
  });
  const box = await ship.boundingBox();
  expect(box!.y + box!.height).toBeLessThan(844);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({ path: `${evidence}/rehearsal-mobile.png` });
  await page.getByRole("button", { name: "Show all 5 findings" }).click();
  await page
    .locator(".finding-row")
    .filter({ hasText: "UNKNOWN" })
    .first()
    .focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".finding-row.selected")).toContainText("UNKNOWN");
  expect(
    await path
      .locator("li")
      .first()
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
  const a11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(a11y.violations).toEqual([]);
});
test("host-style dark tokens remain readable and the actual font fallback is inspected", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await sample(page);
  await expect(page.locator("html")).toHaveAttribute("data-color-mode", "dark");
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.getAnimations().filter((a) => a.playState === "running")
            .length,
      ),
    )
    .toBe(0);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("DOM.enable");
  await cdp.send("CSS.enable");
  const doc = await cdp.send("DOM.getDocument");
  const fonts: Record<string, unknown> = {};
  for (const selector of ["h1", ".path-steps strong"]) {
    const { nodeId } = await cdp.send("DOM.querySelector", {
      nodeId: doc.root.nodeId,
      selector,
    });
    fonts[selector] = await cdp.send("CSS.getPlatformFontsForNode", { nodeId });
  }
  await test
    .info()
    .attach("rendered-fonts", {
      body: JSON.stringify(fonts),
      contentType: "application/json",
    });
  await cdp.detach();
  await page.screenshot({ path: `${evidence}/rehearsal-dark.png` });
  await page
    .getByRole("button", { name: "Save and follow up", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Follow-up", exact: true }),
  ).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.getAnimations().filter((a) => a.playState === "running")
            .length,
      ),
    )
    .toBe(0);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
});

test("all origin counterexamples are inspectable and a manual drill needs its own clock", async ({page}) => {
  await sample(page);
  await page.locator('.finding-row').filter({hasText:'Ingredient origins need evidence'}).click();
  await page.locator('.finding-counterexamples summary').click();
  for (const id of ['FG-102','FG-201','FG-404']) {
    await page.getByRole('button', {name:`Inspect counterexample ${id}`,exact:true}).click();
    await expect(page.getByRole('complementary',{name:'Selected record evidence'}).getByRole('heading',{name:id,exact:true})).toBeVisible();
  }
  await expect(page.getByRole('region',{name:'Selected supporting path'})).toContainText('No supporting path to FG-404');
  await page.getByRole('button',{name:'LotZero Home',exact:true}).click();
  await expect(page.getByText(/of 25 saved rehearsals/)).toBeVisible();
  await page.getByRole('button',{name:'Start a new drill',exact:true}).click();
  await expect(page.getByLabel('Scenario effective time (UTC)')).toHaveValue('');
  await expect(page.getByRole('button',{name:'Run rehearsal',exact:true})).toBeDisabled();
  await page.getByLabel('Scenario effective time (UTC)').fill('2026-11-16T09:00');
  await expect(page.getByRole('button',{name:'Run rehearsal',exact:true})).toBeEnabled();
});

test('unsaved Follow-up offers explicit saving without silently persisting', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await sample(page);
  await page.getByRole('navigation',{name:'Rehearsal navigation'}).getByRole('button',{name:'Follow-up',exact:true}).click();
  const dialog=page.getByRole('dialog');
  await expect(dialog.getByRole('heading')).toHaveText('Save this rehearsal for follow-up?');
  await dialog.getByRole('button',{name:'Keep inspecting'}).click();
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('lotzero.local.v1')!).snapshots.length)).toBe(0);
  await page.getByRole('navigation',{name:'Rehearsal navigation'}).getByRole('button',{name:'Follow-up',exact:true}).click();
  await page.getByRole('dialog').getByRole('button',{name:'Save and follow up'}).click();
  await expect(page.getByRole('heading',{name:'Follow-up',exact:true})).toBeVisible();
});

test("a saved rehearsal ID finds the exact rehearsal when two share a lot", async ({ page }) => {
  const nav = page.getByRole("navigation", { name: "Rehearsal navigation" });
  const save = async () => {
    await nav.getByRole("button", { name: "Follow-up", exact: true }).click();
    await page.getByRole("dialog").getByRole("button", { name: "Save and follow up" }).click();
    await page.getByText("Full saved reference", { exact: true }).click();
    return (await page.getByText(/^ID /).locator("code").innerText()).trim();
  };
  const home = page.getByRole("button", { name: "LotZero Home", exact: true });
  await sample(page);
  const firstId = await save();
  await home.click();
  await page.getByRole("button", { name: "Start a new drill", exact: true }).click();
  await page.getByLabel("Scenario effective time (UTC)").fill("2026-10-28T09:00");
  await page.getByRole("button", { name: "Run rehearsal", exact: true }).click();
  const secondId = await save();
  expect(secondId).not.toBe(firstId);

  await home.click();
  const ledger = page.getByRole("region", { name: "Saved rehearsals" });
  const matchingLot = ledger.getByRole("row").filter({ hasText: "ING-A19" });
  await expect(matchingLot).toHaveCount(2);
  await ledger.getByRole("searchbox", { name: "Search saved rehearsals" }).fill(firstId);
  await expect(matchingLot).toHaveCount(1);
  await matchingLot.getByRole("button", { name: "Open", exact: true }).click();
  await nav.getByRole("button", { name: "Follow-up", exact: true }).click();
  await page.getByText("Full saved reference", { exact: true }).click();
  await expect(page.getByText(/^ID /).locator("code")).toHaveText(firstId);
});
