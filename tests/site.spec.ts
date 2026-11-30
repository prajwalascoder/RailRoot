import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("desktop navigation, theme preference and legal pages", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page).toHaveTitle("Railroot — Unified Backend Infrastructure | Coming Soon");
  const header = page.getByRole("banner");
  await expect(header.getByRole("link", { name: "Railroot on GitHub" })).toHaveCount(0);
  const systemTheme = header.getByRole("button", { name: "System theme" });
  await expect(systemTheme).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await header.getByRole("button", { name: "Light theme" }).click();
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
  await systemTheme.click();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
  await header.getByRole("link", { name: "Modules" }).click();
  await expect(page).toHaveURL(/#modules$/);
  await expect(header.getByRole("link", { name: "Modules" })).toHaveAttribute("aria-current", "location");
  await page.getByRole("contentinfo").getByRole("link", { name: "Privacy Policy" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy Policy");
  await page.getByRole("link", { name: "Terms", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Terms");
});

test("mobile drawer restores focus and supports keyboard navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const drawer = page.getByRole("dialog", { name: "Navigation" });
  await expect(drawer).toBeVisible();
  await expect(drawer.getByRole("button", { name: "Close navigation" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await drawer.getByRole("button", { name: "Light theme" }).click();
  await drawer.getByRole("link", { name: "Roadmap" }).click();
  await expect(drawer).toBeHidden();
  await expect(page).toHaveURL(/#roadmap$/);
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
});

test.describe("dashboard on a touch device", () => {
  test.use({ isMobile: true, hasTouch: true, viewport: { width: 320, height: 700 } });

  test("switches views and fits recent activity on a narrow screen", async ({ page }) => {
    await page.goto("/#product-preview");
    const view = page.getByRole("combobox", { name: "Demo view" });
    await expect(view).toHaveValue("overview");
    await expect(page.getByRole("group", { name: "Dashboard views" })).toBeHidden();
    await expect(page.getByRole("button", { name: "Collapse dashboard sidebar" })).toBeHidden();
    await view.selectOption("api-testing");
    await expect(page.locator("#dashboard-content").getByRole("heading", { name: "API Testing" })).toBeVisible();
    await expect(page.getByRole("cell", { name: "POST /v1/refunds" })).toBeVisible();
    const activity = page.getByRole("region", { name: "Recent activity table" });
    expect(await activity.evaluate((element) => element.scrollWidth)).toBe(await activity.evaluate((element) => element.clientWidth));
    await view.selectOption("overview");
    const range = page.getByRole("combobox", { name: "Throughput time range" });
    await range.scrollIntoViewIfNeeded();
    await expect(page.locator(".recharts-area").first()).toBeVisible();
    await range.selectOption("12h");
    await expect(range).toHaveValue("12h");
  });
});

test("dashboard, module details, incident, SDK copy and architecture", async ({ page, context }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const card = page.getByRole("article").filter({ has: page.getByRole("heading", { name: "Webhook Gateway", exact: true }) });
  await card.getByText("Explore capabilities").click();
  await expect(card.getByText("Localhost tunneling")).toBeVisible();
  await card.getByRole("button", { name: "Replay sample" }).click();
  await expect(card.getByRole("status")).toHaveText(/event has been replayed/);
  await expect(page.getByText("Interactive Demo · Simulated Data")).toBeVisible();
  const range = page.getByLabel("Throughput time range");
  await range.scrollIntoViewIfNeeded();
  await expect(page.locator(".recharts-area").first()).toBeVisible();
  await range.selectOption("12h");
  await expect(range).toHaveValue("12h");
  await expect(page.getByRole("group", { name: "Simulated events and retries by hour" }).getByText("12:00", { exact: true })).toBeVisible();
  const views = page.getByRole("group", { name: "Dashboard views" });
  for (const [button, heading] of [["Webhooks", "Webhooks"], ["Jobs", "Jobs & Scheduling"], ["Queues", "Queues"], ["Notifications", "Notifications"], ["API Testing", "API Testing"], ["Backups", "Database Backups"], ["Observability", "Observability"], ["AI Intelligence", "AI Intelligence"]]) {
    await views.getByRole("button", { name: button, exact: true }).click();
    await expect(page.locator("#dashboard-content").getByRole("heading", { name: heading, exact: true })).toBeVisible();
  }
  await page.getByRole("button", { name: "Collapse dashboard sidebar" }).click();
  await expect(page.getByRole("button", { name: "Expand dashboard sidebar" })).toHaveAttribute("aria-expanded", "false");
  await views.getByRole("button", { name: "Overview" }).click();
  await expect(page.getByRole("heading", { name: "Recent activity" })).toBeVisible();
  await page.getByRole("button", { name: /Queue backlog detected/ }).click();
  await expect(page.getByText(/queue depth rose from 24 to 128/)).toBeVisible();
  await page.getByRole("button", { name: "How confident are you?" }).click();
  await expect(page.getByText(/still need to rule out/)).toBeVisible();
  const tab = page.getByRole("tab", { name: "Jobs" });
  await tab.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Queues" })).toBeFocused();
  await page.getByRole("button", { name: "Copy SDK example" }).click();
  await expect(page.getByRole("status").getByText("Copied", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("railroot.queues.publish");
  await page.getByRole("button", { name: "Observability layer" }).click();
  await expect(page.getByText("Correlate logs, metrics and distributed traces across the platform.")).toBeVisible();
  expect(errors).toEqual([]);
});

for (const theme of ["dark", "light"] as const) {
  test(`${theme} is responsive and accessible at representative widths`, async ({ page }, info) => {
    await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
      await page.goto("/");
      await expect(page.locator("html")).toHaveClass(new RegExp(`\\b${theme}\\b`));
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `horizontal overflow at ${width}px`).toBe(width);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      if (width === 390 || width === 1440) {
        await page.getByLabel("Throughput time range").scrollIntoViewIfNeeded();
        await expect(page.locator(".recharts-area").first()).toBeVisible();
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: info.outputPath(`${theme}-${width}.png`), fullPage: true, animations: "disabled", caret: "initial" });
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
        expect(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
      } else {
        await page.screenshot({ path: info.outputPath(`${theme}-${width}.png`), animations: "disabled", caret: "initial" });
      }
    }
  });
}

test("SEO assets resolve and mobile waitlist reports unavailable storage", async ({ page, request }) => {
  for (const path of ["/icon.png", "/opengraph-image", "/robots.txt", "/sitemap.xml"]) {
    expect((await request.get(path)).ok()).toBeTruthy();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#early-access");
  const form = page.locator("form");
  await form.getByRole("button", { name: "Join the Waitlist" }).click();
  await expect(form.getByText("Enter a valid email address.")).toBeVisible();
  await form.getByLabel("Email address").fill("valid@example.com");
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Join the Waitlist" }).click();
  await expect(form.getByRole("status")).toHaveText(/temporarily unavailable/);
});
