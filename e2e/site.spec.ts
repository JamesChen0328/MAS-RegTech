import { expect, test, type Page } from "@playwright/test";

const routes = [
  "/",
  "/radar/",
  "/memos/",
  "/mapping/",
  "/beta/",
  "/insights/",
  "/how-it-works/",
  "/methodology/",
];

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "/mas-regtech").replace(/\/$/, "");

function sitePath(path: string) {
  const normalized = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  return `${basePath}${normalized}`;
}

async function open(page: Page, path: string) {
  await page.goto(sitePath(path));
}

test.describe("navigation and dropdowns", () => {
  test("desktop dropdowns open with mouse and keyboard", async ({ page }) => {
    await open(page, "/");
    const product = page.locator(".site-nav-desktop").getByRole("button", { name: "Product" });
    await product.click();
    await expect(page.locator(".site-nav-desktop").getByRole("link", { name: "MAS Radar" })).toBeVisible();
    await page.locator(".site-nav-desktop").getByRole("link", { name: "MAS Radar" }).click();
    await expect(page).toHaveURL(new RegExp(`${basePath}/radar/?$`));
    await expect(page.getByRole("heading", { name: "MAS Radar" })).toBeVisible();

    await open(page, "/");
    const insights = page.locator(".site-nav-desktop").getByRole("button", { name: "Insights" });
    await insights.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".site-nav-desktop").getByRole("link", { name: "Snapshot charts" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".site-nav-desktop").getByRole("link", { name: "Snapshot charts" })).toBeHidden();
  });

  test("dropdowns open with touch", async ({ browser }) => {
    const context = await browser.newContext({ hasTouch: true, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await open(page, "/");
    await page.locator(".site-nav-desktop").getByRole("button", { name: "About" }).tap();
    await page.locator(".site-nav-desktop").getByRole("link", { name: "Methodology and sources" }).tap();
    await expect(page).toHaveURL(new RegExp(`${basePath}/methodology/?$`));
    await context.close();
  });

  test("mobile menu opens and reaches a product page", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, "/");
    await page.getByRole("button", { name: "Menu" }).click();
    await expect(page.locator("#site-nav-mobile")).toBeVisible();
    await page.locator("#site-nav-mobile").getByRole("button", { name: "Product" }).click();
    await page.locator("#site-nav-mobile").getByRole("link", { name: "Impact Memos" }).click();
    await expect(page).toHaveURL(new RegExp(`${basePath}/memos/?$`));
  });
});

test("ticker pause toggles", async ({ page }) => {
  await open(page, "/");
  const pause = page.getByRole("button", { name: "Pause updates" });
  await pause.click();
  await expect(page.getByRole("button", { name: "Play updates" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Play updates" }).click();
  await expect(page.getByRole("button", { name: "Pause updates" })).toHaveAttribute("aria-pressed", "false");
});

test("disclaimer toggle reveals the exact notice", async ({ page }) => {
  await open(page, "/");
  const notice = page.locator("details.full-banner");
  await expect(notice).toHaveJSProperty("open", false);
  await notice.locator("summary").click();
  await expect(notice).toHaveJSProperty("open", true);
  await expect(notice).toContainText("Important Notice — Informational & Workflow Use Only (Not Legal Advice):");
  await expect(notice).toContainText("This output is generated for regulatory intelligence and internal compliance workflow assistance only.");
  await expect(page.locator(".compact-bar")).toContainText(
    "Informational regulatory workflow output only — not legal advice. Human MLRO / Compliance Officer verification and sign-off required before acting.",
  );
});

test.describe("radar", () => {
  test("filters, searches, sorts, and inspects a record", async ({ page }) => {
    await open(page, "/radar/");
    await expect(page.locator(".count")).toContainText("98 of 98 records");

    await page.locator("#f-cat").selectOption("consultations");
    await expect(page.locator(".count")).not.toContainText("98 of 98 records");
    await expect(page.locator(".badge[data-status='NON_BINDING_CONSULTATION']").first()).toContainText(
      "Non-binding consultation",
    );

    await page.locator("#f-cat").selectOption("");
    await page.locator("#f-bind").selectOption("BINDING");
    const bindingCount = await page.locator(".count").innerText();
    expect(bindingCount).not.toContain("98 of 98");

    await page.locator("#f-bind").selectOption("");
    await page.locator("#f-q").fill("no-such-record-xyz");
    await expect(page.getByText("No records match the current filters.").first()).toBeVisible();

    await page.locator("#f-q").fill("");
    await page.locator("#f-sort").selectOption("asc");
    const firstAsc = await page.locator(".radar-table tbody tr").first().locator("td").nth(4).innerText();
    await page.locator("#f-sort").selectOption("desc");
    const firstDesc = await page.locator(".radar-table tbody tr").first().locator("td").nth(4).innerText();
    expect(firstAsc).not.toEqual(firstDesc);

    await page.locator(".radar-table").getByRole("button", { name: "Inspect" }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("source_sha256");
    await expect(dialog).toContainText("Retrieved (SGT)");
    await dialog.getByRole("button", { name: "Close" }).click();
    await expect(dialog).toHaveCount(0);
  });
});

test("memo expand shows sign-off", async ({ page }) => {
  await open(page, "/memos/");
  const memo = page.locator("details.memo").first();
  await memo.locator(":scope > summary").click();
  await expect(memo).toHaveJSProperty("open", true);
  await expect(memo.getByRole("heading", { name: "Compliance Officer / MLRO Review & Sign-Off" })).toBeVisible();
  await memo.getByText("Record details").click();
  await expect(memo).toContainText("source_sha256");
});

test.describe("mapping", () => {
  test("filters rows and exports CSV", async ({ page }) => {
    await open(page, "/mapping/");
    await expect(page.getByText("SYNTHETIC DEMO POLICY").first()).toBeVisible();
    await expect(page.locator(".count")).toContainText("13 of 13 rows");

    await page.locator("#m-gap").selectOption("GAP_IDENTIFIED");
    await expect(page.locator(".count")).not.toContainText("13 of 13 rows");
    await expect(page.locator(".mapping-row").first()).toContainText("Gap identified");

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Export CSV" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("synthetic-demo-policy-mapping.csv");
    const csvPath = await download.path();
    expect(csvPath).toBeTruthy();
    const fs = await import("node:fs");
    const csv = fs.readFileSync(csvPath!, "utf8");
    const rows = csv.trim().split("\n");
    expect(rows[0]).toContain("mapping_id");
    expect(rows.length).toBeGreaterThan(1);
    expect(rows.length).toBeLessThan(14);
    expect(csv).toContain("SYNTHETIC DEMO POLICY");
  });
});

test("beta flow prepares an unpaid request summary", async ({ page }) => {
  await open(page, "/beta/");
  await expect(page.getByText("S$0 fees, zero invoicing, zero commercial obligation.").first()).toBeVisible();
  await expect(page.getByText("self-hosted")).toHaveCount(0);
  await page.locator("#name").fill("Alex Tan");
  await page.locator("#firm").fill("Example Compliance");
  await page.locator("#licence").fill("MPI MLRO");
  await page.locator("#email").fill("alex@example.com");
  await page.getByRole("button", { name: "Request 14-Day Beta Pilot" }).click();
  await expect(page.locator(".confirm")).toContainText("S$0");
  await expect(page.locator(".summary-pre")).toContainText("Alex Tan");
  await expect(page.locator(".summary-pre")).toContainText("zero commercial obligation");
});

test("internal links resolve", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const route of routes) {
    await open(page, route);
    const hrefs = await page.locator("a[href]").evaluateAll((anchors) =>
      anchors.map((anchor) => (anchor as HTMLAnchorElement).getAttribute("href") || ""),
    );
    for (const href of hrefs) {
      if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#")) continue;
      seen.add(href);
    }
  }

  expect(seen.size).toBeGreaterThan(5);
  for (const href of seen) {
    const response = await request.get(href);
    expect(response.status(), href).toBeLessThan(400);
  }
});

test("footer credit is present", async ({ page }) => {
  await open(page, "/");
  await expect(page.getByText("Built by James Chen")).toBeVisible();
});
