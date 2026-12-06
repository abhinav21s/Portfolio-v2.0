import { test, expect } from "@playwright/test";
import { projects, contacts, experience, profile } from "../src/data/portfolio";

test.beforeEach(async ({ page }) => {
  for (const project of projects) {
    if (project.links.demo) {
      await page.route(project.links.demo.replace(/\/$/, "") + "/", (route) =>
        route.fulfill({
          contentType: "text/html",
          body: "<h1>Live project fixture</h1>",
        }),
      );
    }
  }
});

test("power lifecycle, project navigation and session restore", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("button", {name: /Power on/})).toBeVisible();
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: /Guest.*unlock/i }).click();
  await page
    .getByRole("button", { name: "Project Explorer", exact: true })
    .click();
  const explorer = page.getByRole("region", {
    name: "Project Explorer",
    exact: true,
  });
  const project = projects[0];
  await explorer
    .getByRole("button", { name: new RegExp(project.title) })
    .click();
  await expect(page).toHaveURL(new RegExp("/projects/" + project.id + "$"));
  await page.reload();
  await expect(
    explorer.getByRole("heading", { name: project.title }),
  ).toBeVisible();
  await expect(explorer.getByRole("button", { name: /Restore/ })).toBeVisible();
  await expect(page.locator(".dock")).toBeHidden();
  await expect(page.locator(".sysbar")).toBeHidden();
  await explorer.getByRole("button", { name: /Minimize/ }).click();
  await expect(explorer).toBeHidden();
  await page
    .getByRole("button", { name: "Project Explorer", exact: true })
    .click();
  await explorer.getByRole("button", { name: /Restore/ }).click();
  await page.getByRole("button", { name: "Power menu", exact: true }).click();
  await page.getByRole("button", { name: "Lock", exact: true }).click();
  await expect(page.getByRole("button", {name: /Guest.*unlock/i})).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(
    explorer.getByRole("heading", { name: project.title }),
  ).toBeVisible();
  await explorer.getByRole("button", { name: /Restore/ }).click();
  await page.getByRole("button", { name: "Power menu", exact: true }).click();
  await page.getByRole("button", { name: "Restart", exact: true }).click();
  await page.getByRole("button", { name: /Guest.*unlock/i }).click();
  await expect(explorer).toBeHidden();
  await page.getByRole("button", { name: "Power menu", exact: true }).click();
  await page.getByRole("button", { name: "Shut down" }).click();
  await expect(page.getByRole("button", { name: /Power on/ })).toBeVisible();
});
test("terminal filesystem, launcher search and all portfolio routes", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/terminal");
  const input = page.getByRole("textbox", { name: "Terminal command" });
  await input.fill("cd projects");
  await input.press("Enter");
  await input.fill("ls");
  await input.press("Enter");
  await expect(page.locator(".shell [role=status]")).toContainText(".md");
  await input.fill('open "' + projects[0].title + '"');
  await input.press("Enter");
  await expect(
    page.getByRole("heading", { name: projects[0].title }),
  ).toBeVisible();
  await page.keyboard.press("Control+k");
  await page.getByPlaceholder("Search applications…").fill("experience");
  await page.getByPlaceholder("Search applications…").press("Enter");
  await page.getByText(experience[0].company, { exact: false }).first().click();
  await expect(page.getByText(experience[0].achievements[0])).toBeVisible();
  await page.goto("/skills");
  await page.getByRole("textbox", { name: "Search packages" }).fill("React");
  await expect(
    page.locator("summary").filter({ hasText: "React" }),
  ).toBeVisible();
  await page.goto("/about");
  await expect(page.getByRole("heading", { name: profile.name })).toBeVisible();
  expect(errors).toEqual([]);
});
test("mobile contacts, preferences and direct links", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Skip to desktop" }).click();
  await page.getByRole("button", { name: "Wi-Fi contact channels" }).click();
  const email = contacts.find((c) => c.kind === "email")!;
  await page
    .getByRole("region", { name: "network panel" })
    .getByRole("button", { name: email.label, exact: true })
    .click();
  await page.getByLabel("Subject", { exact: true }).fill("Hello & welcome");
  await expect(page.getByRole("link", { name: "Open email" })).toHaveAttribute(
    "href",
    new RegExp("subject=Hello%20%26%20welcome"),
  );
  await page.keyboard.press("Escape");
  await page.goto("/settings");
  await page
    .getByRole("combobox", { name: "Theme", exact: true })
    .selectOption("light");
  await page.getByRole("button", { name: "tundra", exact: true }).click();
  await page.reload();
  await expect(page.locator(".system")).toHaveClass(/light/);
  await expect(page.locator(".landscape")).toHaveClass(/tundra/);
  await expect(
    page.getByRole("region", { name: "Settings", exact: true }),
  ).toBeInViewport();
});

test("project opens full screen with a live preview and recovers from an unavailable repository", async ({
  page,
}) => {
  const project = projects.find((p) => p.links.github && p.links.demo)!;
  let requests = 0;
  let available = false;
  await page.route("https://api.github.com/repos/**", (route) => {
    requests++;
    return route.fulfill({
      status: available ? 200 : 503,
      json: route.request().url().endsWith("/contents")
        ? [{ name: "README.md", type: "file", html_url: project.links.github }]
        : { description: project.description, language: "JavaScript" },
    });
  });
  await page.goto("/projects/" + project.id);
  await expect(
    page
      .frameLocator("iframe")
      .getByRole("heading", { name: "Live project fixture" }),
  ).toBeVisible();
  const viewport = page.viewportSize()!;
  await expect.poll(() => page.locator(".window.active").boundingBox()).toEqual({
    x: 0,
    y: 0,
    width: viewport.width,
    height: viewport.height,
  });
  const details = await page.locator(".project-info").boundingBox();
  expect(details!.width / viewport.width).toBeCloseTo(0.3, 2);
  expect(requests).toBe(0);
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    page.getByRole("link", { name: "Open website" }).click(),
  ]);
  expect(new URL(popup.url()).origin).toBe(new URL(project.links.demo!).origin);
  await popup.close();
  await page.getByRole("button", { name: "GitHub" }).click();
  await expect(
    page.getByText("Preview unavailable.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open repository" }),
  ).toHaveAttribute("href", project.links.github!);
  available = true;
  await page.getByRole("button", { name: "Refresh preview" }).click();
  await expect(page.getByRole("link", { name: "README.md" })).toBeVisible();
  await page.getByRole("button", { name: "All projects", exact: true }).click();
  await page.goBack();
  await expect(
    page.getByRole("heading", { name: project.title }),
  ).toBeVisible();
});

test("standby and desktop layout render within the viewport", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await page.getByRole("button", { name: /power on/i }).waitFor();
  await page.screenshot({ path: testInfo.outputPath("standby.png") });
  await page.getByRole("button", { name: "Skip to desktop" }).click();
  await expect(
    page.getByRole("button", { name: "System Info", exact: true }),
  ).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("desktop.png") });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("repository-only project opens automatically on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const project = projects.find((p) => !p.links.demo && p.links.github)!;
  await page.route("https://api.github.com/repos/**", (route) =>
    route.fulfill({
      json: route.request().url().endsWith("/contents")
        ? []
        : { description: "Repository loaded", language: "TypeScript" },
    }),
  );
  await page.goto("/projects/" + project.id);
  await expect(page.getByText("Repository loaded")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open repository" }),
  ).toHaveAttribute("href", project.links.github!);
  await expect(page.locator(".sysbar")).toBeHidden();
  const info = await page.locator(".project-info").boundingBox();
  const preview = await page.locator(".preview").boundingBox();
  expect(preview!.y).toBeGreaterThanOrEqual(info!.y + info!.height - 1);
});

test("manually maximizing a window fills the viewport and restores the desktop controls", async ({page}) => {
  await page.goto("/about");
  const frame = page.getByRole("region", { name: "System Info", exact: true });
  await frame.getByRole("button", { name: "Maximize System Info" }).click();
  await expect(page.locator(".sysbar")).toBeHidden();
  await expect(page.locator(".dock")).toBeHidden();
  const viewport = page.viewportSize()!;
  await expect.poll(() => frame.boundingBox()).toEqual({x:0, y:0, width:viewport.width, height:viewport.height});
  await frame.getByRole("button", { name: "Restore System Info" }).click();
  await expect(page.locator(".sysbar")).toBeVisible();
  await expect(page.locator(".dock")).toBeVisible();
});
