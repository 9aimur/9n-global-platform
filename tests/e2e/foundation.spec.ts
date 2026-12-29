import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => {
  page.on("pageerror", (e) => { throw e; });
});

test("pages open, fit the screen and have one main title", async ({ page }) => {
  for (const path of ["/", "/style-guide", "/style-guide/system-check", "/candidate/login", "/admin/login"]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
  }
});

test("no link on the public pages is dead", async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of ["/", "/style-guide", "/candidate/login"]) {
    await page.goto(path);
    for (const href of await page.locator("a[href^='/']").evaluateAll((a) => a.map((x) => x.getAttribute("href")!))) links.add(href);
  }
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
});

test("portals are closed without sign-in", async ({ page }) => {
  await page.goto("/admin/candidates");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await page.goto("/candidate/documents");
  await expect(page).toHaveURL(/\/candidate\/login$/);
});

test("test site is hidden from search engines and sends security headers", async ({ request }) => {
  const home = await request.get("/");
  expect(home.headers()["x-robots-tag"]).toContain("noindex");
  expect(home.headers()["x-frame-options"]).toBe("DENY");
  expect(home.headers()["x-powered-by"]).toBeUndefined();
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  expect((await request.get("/no-such-page")).status()).toBe(404);
});

test("phone menu opens and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/style-guide");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("form explains mistakes and accepts correct answers", async ({ page }) => {
  await page.goto("/style-guide");
  await page.getByRole("button", { name: "Check the form" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByLabel("Full name")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("Full name").fill("Sample Person");
  await page.getByLabel("Mobile number").fill("01700000000");
  await page.getByLabel("Skill level").selectOption("Skilled");
  await page.getByRole("button", { name: "Check the form" }).click();
  await expect(page.getByText("The form is correct. Nothing was saved.")).toBeVisible();
});

test("list searches, sorts and changes page", async ({ page }) => {
  await page.goto("/style-guide");
  const list = page.getByRole("region", { name: "Sample applications" });
  await expect(list.locator("tbody tr")).toHaveCount(5);
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.getByText("Page 2 of 2")).toBeVisible();
  await page.getByLabel("Search Sample applications").fill("Rejected");
  await expect(list.locator("tbody tr")).toHaveCount(1);
  await page.getByLabel("Search Sample applications").fill("");
  await list.getByRole("button", { name: "Status" }).click();
  await expect(list.getByRole("columnheader", { name: "Status" })).toHaveAttribute("aria-sort", "ascending");
  await expect(list.locator("tbody tr").first()).toContainText("Cancelled");
});

test("question before an important action", async ({ page }) => {
  await page.goto("/style-guide");
  await page.getByRole("button", { name: "Ask first" }).click();
  await page.getByRole("button", { name: "Close job" }).click();
  await expect(page.getByText("Confirmed. Nothing was changed.")).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("stored page refreshes on request", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "one run is enough; parallel runs would refresh each other");
  await page.goto("/style-guide/system-check");
  const first = await page.locator("time").getAttribute("datetime");
  await page.reload();
  expect(await page.locator("time").getAttribute("datetime")).toBe(first);
  await page.getByRole("button", { name: "Make the page again" }).click();
  await expect(page.locator("time")).not.toHaveAttribute("datetime", first!);
});

test("stage circles line up", async ({ page, isMobile }) => {
  await page.goto("/style-guide");
  const boxes = await page.locator("ol li > span:first-child").evaluateAll((e) => e.map((x) => x.getBoundingClientRect()).map((r) => [r.left, r.top]));
  expect(boxes).toHaveLength(8);
  const axis = isMobile ? 0 : 1;
  expect(new Set(boxes.map((b) => Math.round(b[axis]!))).size).toBe(1);
});
