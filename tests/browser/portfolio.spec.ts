import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("local navigation and fragment targets resolve", async ({
  page,
  request,
}) => {
  const urls = new Set<string>();
  for (const path of [
    "/",
    "/projects",
    "/products",
    "/projects/distro",
    "/about",
    "/contact",
    "/lab",
  ]) {
    await page.goto(path);
    for (const href of await page
      .locator("a[href]")
      .evaluateAll((links) =>
        links.map((link) => (link as HTMLAnchorElement).href),
      ))
      urls.add(href);
  }
  for (const href of urls) {
    const url = new URL(href);
    if (url.origin !== "http://localhost:3000") {
      expect([
        "https://distro-509019.web.app/app",
        "https://github.com/thisara199/BookNest-downloads",
        "mailto:thisara199@gmail.com",
        "tel:+94712232151",
        "https://wa.me/94712232151",
      ]).toContain(href);
      continue;
    }
    const response = await request.get(url.pathname);
    expect(response.status(), href).toBe(200);
    if (url.hash)
      expect(await response.text(), href).toContain(
        `id="${url.hash.slice(1)}"`,
      );
  }
});
test("home is accessible, responsive and free of console errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Senior Software",
  );
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Engineer",
  );
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.screenshot({
      path: `test-results/home-${width}.png`,
      fullPage: true,
      animations: "disabled",
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
  expect(errors).toEqual([]);
});
test("Distro completes offline conflict recovery and dispatch", async ({
  page,
}) => {
  await page.goto("/projects/distro");
  await page.getByRole("button", { name: "Start sandbox" }).click();
  await page.getByRole("button", { name: "Go offline" }).click();
  await page.getByRole("button", { name: "Queue order", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("4 units queued");
  await page.getByRole("button", { name: "Simulate competing order" }).click();
  await page.getByRole("button", { name: "Reconnect", exact: true }).click();
  await page.getByRole("button", { name: "Sync queued order" }).click();
  await expect(page.getByRole("status")).toContainText("Stock changed");
  await page
    .getByRole("button", { name: "Review latest stock & retry" })
    .click();
  await page.getByRole("button", { name: "Sync queued order" }).click();
  await expect(page.getByRole("status")).toContainText("reserved");
  await page.getByRole("button", { name: "Prepare invoice" }).click();
  await page.getByRole("button", { name: "Simulate dispatch" }).click();
  await expect(page.getByRole("status")).toContainText("Workflow complete");
  await page.getByRole("button", { name: "Reset Distro sandbox" }).click();
  await expect(page.getByRole("status")).toContainText("Session ready");
});
test("POS validates stock, changes quantities and produces a receipt", async ({
  page,
}) => {
  await page.goto("/projects/retail-pos");
  await expect(
    page.getByRole("button", { name: "Simulate checkout" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: /^Add Studio mug / }).click();
  await page
    .getByRole("button", { name: "Add one Studio mug", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Remove one Studio mug", exact: true })
    .click();
  for (let i = 0; i < 4; i++)
    await page.getByRole("button", { name: /^Add Arc desk lamp / }).click();
  await expect(page.getByRole("status")).toContainText("Only 3");
  await page.getByRole("button", { name: "Simulate checkout" }).click();
  await expect(page.getByText("All checked out.")).toBeVisible();
  await expect(page.locator(".receipt-total")).toContainText("$210.00");
  await expect(page.getByRole("status")).toContainText("No payment was taken");
});
test("project discovery, empty states and deep links work", async ({
  page,
}) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Exploration", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(3);
  await page
    .getByRole("textbox", { name: "Search projects" })
    .fill("not-a-project");
  await expect(page.getByText("No projects found.")).toBeVisible();
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.locator(".project-card")).toHaveCount(7);
  await page.locator('a[href="/projects/distro"]').click();
  await expect(
    page.getByRole("heading", { name: "Distro.", level: 1 }),
  ).toBeVisible();
  await page.goto("/projects/does-not-exist");
  await expect(
    page.getByRole("heading", { name: "This path ends here." }),
  ).toBeVisible();
});
test("lab executes real error paths and sorts data accessibly", async ({
  page,
}) => {
  await page.goto("/lab");
  for (const [scenario, status] of [
    ["valid", "200"],
    ["invalid", "400"],
    ["conflict", "409"],
    ["stock", "422"],
  ]) {
    await page.getByLabel("Choose a scenario").selectOption(scenario);
    await page.getByRole("button", { name: "Send request" }).click();
    await expect(page.locator(".api-response .panel-label")).toContainText(
      status,
    );
  }
  await page
    .getByRole("textbox", { name: "Search inventory" })
    .fill("nothing-here");
  await expect(page.getByText("No matching inventory.")).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await page.getByRole("button", { name: "Available", exact: true }).click();
  await expect(page.locator("tbody tr").first()).toContainText("Display stand");
  await page
    .getByRole("button", { name: "Web client NEXT.JS / REACT" })
    .click();
  await expect(
    page.getByRole("heading", { name: "The interaction boundary" }),
  ).toBeVisible();
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
});
test("mobile menu, keyboard skip link and reduced motion work", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Enable animations" }),
  ).toBeVisible();
  expect(
    await page
      .locator(".orbit-one")
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/#main");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Projects", exact: true })
    .click();
  await expect(page).toHaveURL("/projects");
  await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
});
test("all content routes and metadata resolve with safe headers", async ({
  page,
  request,
}) => {
  const routes = [
    "/about",
    "/contact",
    "/projects/hospitality",
    "/projects/warehouse",
    "/projects/commerce",
    "/projects/home-library",
    "/projects/enterprise-web",
  ];
  for (const path of routes) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `http://localhost:3000${path}`,
    );
    await page.setViewportSize({ width: 360, height: 800 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(audit.violations, path).toEqual([]);
  }
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/opengraph-image",
    "/icon.svg",
  ])
    expect((await request.get(path)).status()).toBe(200);
});
test("API rejects malformed, oversized and cross-origin input", async ({
  request,
}) => {
  expect(
    (
      await request.post("/api/demo/orders", {
        data: "{bad",
        headers: { "Content-Type": "application/json" },
      })
    ).status(),
  ).toBe(400);
  expect(
    (
      await request.post("/api/demo/orders", {
        data: { action: "reset" },
        headers: { Origin: "https://untrusted.invalid" },
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await request.post("/api/demo/orders", {
        data: "x".repeat(3000),
        headers: { "Content-Type": "application/json" },
      })
    ).status(),
  ).toBe(413);
  expect(
    (
      await request.post("/api/demo/orders", {
        data: "hello",
        headers: { "Content-Type": "text/plain" },
      })
    ).status(),
  ).toBe(415);
});
