import { test, expect } from "@playwright/test";
import { projects, contacts, experience, profile } from "../src/data/portfolio";

async function mockRepository(
  page: import("@playwright/test").Page,
  url: string,
) {
  const repo = new URL(url).pathname;
  const api = "https://api.github.com/repos" + repo;
  function file(path: string, text: string) {
    return {
      name: path.split("/").pop(),
      path,
      type: "file",
      html_url: url + "/blob/main/" + path,
      encoding: "base64",
      content: Buffer.from(text).toString("base64"),
    };
  }
  const source = file("src/main.ts", "export const version = 1;");
  await page.route(api + "**", (route) => {
    const path = route.request().url().slice(api.length);
    const responses: Record<string, unknown> = {
      "": {
        full_name: repo.slice(1),
        default_branch: "main",
        stargazers_count: 1,
        language: "TypeScript",
      },
      "/readme": file("README.md", "# Project guide\n\nGetting started."),
      "/contents": [{ name: "src", path: "src", type: "dir" }],
      "/contents/src": [source],
      "/contents/src/main.ts": source,
    };
    return route.fulfill({ json: responses[path] });
  });
}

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
  await expect(page.getByRole("button", { name: /Power on/ })).toBeVisible();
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
  await expect(
    page.getByRole("button", { name: /Guest.*unlock/i }),
  ).toBeVisible();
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
  await input.fill("help");
  await page.getByRole("button", { name: "Run command" }).click();
  const output = page.locator(".shell [role=status]");
  await expect(output).toContainText("DESCRIPTION");
  const guide = (await output.textContent())!;
  expect(
    guide
      .split("\n")
      .some((row) => row.startsWith("help") && row.includes("Show this guide")),
  ).toBe(true);
  await expect(input).toBeFocused();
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
  await page.getByRole("region",{name:"Package Manager",exact:true}).screenshot({path:test.info().outputPath("packages.png")});
  await page.getByRole("textbox", { name: "Search packages" }).fill("React");
  await expect(
    page.locator(".package-row strong").filter({ hasText: /^React$/ }),
  ).toBeVisible();
  const reactPackage = page
    .locator(".package-row")
    .filter({ has: page.getByText("React", { exact: true }) });
  await expect(
    reactPackage.getByText("Component-based application interfaces."),
  ).toBeVisible();
  await reactPackage.locator("summary").click();
  await expect(reactPackage.getByRole("button").first()).toBeVisible();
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
  await page.getByRole("combobox", { name: "Theme", exact: true }).click();
  await page.getByRole("option", { name: "Light", exact: true }).click();
  await page.getByRole("button", { name: "tundra", exact: true }).click();
  await page.reload();
  await expect(page.locator(".system")).toHaveClass(/light/);
  await expect(page.locator(".landscape")).toHaveClass(/tundra/);
  await expect(
    page.getByRole("region", { name: "Settings", exact: true }),
  ).toBeInViewport();
});

test("project opens full screen with a live preview and opens the full GitHub page", async ({
  page,
}) => {
  const project = projects.find((p) => p.links.github && p.links.demo)!;
  await page.context().route(project.links.github!, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<h1>GitHub repository</h1>",
    }),
  );
  await page.goto("/projects/" + project.id);
  await expect(
    page
      .frameLocator("iframe")
      .getByRole("heading", { name: "Live project fixture" }),
  ).toBeVisible();
  const viewport = page.viewportSize()!;
  await expect
    .poll(() => page.locator(".window.active").boundingBox())
    .toEqual({
      x: 0,
      y: 0,
      width: viewport.width,
      height: viewport.height,
    });
  const details = await page.locator(".project-info").boundingBox();
  expect(details!.width / viewport.width).toBeCloseTo(0.3, 2);
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    page.getByRole("link", { name: "Open website" }).click(),
  ]);
  expect(new URL(popup.url()).origin).toBe(new URL(project.links.demo!).origin);
  await popup.close();
  await mockRepository(page, project.links.github!);
  await page.getByRole("button", { name: "GitHub", exact: true }).click();
  const reader = page.getByRole("article", { name: "GitHub repository" });
  await expect(
    reader.getByRole("heading", { name: "Project guide" }),
  ).toBeVisible();
  await reader.getByRole("button", { name: "Files", exact: true }).click();
  await reader.getByRole("button", { name: "src", exact: true }).click();
  await reader.getByRole("button", { name: "main.ts", exact: true }).click();
  await expect(reader.locator("pre")).toHaveText("export const version = 1;");
  const [repoTab] = await Promise.all([
    page.waitForEvent("popup"),
    page.getByRole("link", { name: "Open on GitHub" }).click(),
  ]);
  await expect(repoTab).toHaveURL(project.links.github!);
  await repoTab.close();
  await page.getByRole("button", { name: "Live website" }).click();
  await expect(
    page
      .frameLocator("iframe")
      .getByRole("heading", { name: "Live project fixture" }),
  ).toBeVisible();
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

test("repository-only project links to its full GitHub page on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const project = projects.find((p) => !p.links.demo && p.links.github)!;
  await mockRepository(page, project.links.github!);
  await page.goto("/projects/" + project.id);
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Project guide" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open on GitHub" }),
  ).toHaveAttribute("href", project.links.github!);
  await expect(page.locator(".sysbar")).toBeHidden();
  const gap = await page.locator(".project-detail").evaluate((detail) => {
    const info = detail.querySelector(".project-info")!.getBoundingClientRect();
    const preview = detail.querySelector(".preview")!.getBoundingClientRect();
    return preview.top - info.bottom;
  });
  expect(gap).toBeGreaterThanOrEqual(-1);
});

test("manually maximizing a window fills the viewport and restores the desktop controls", async ({
  page,
}) => {
  await page.goto("/about");
  const frame = page.getByRole("region", { name: "System Info", exact: true });
  await frame.getByRole("button", { name: "Maximize System Info" }).click();
  await expect(page.locator(".sysbar")).toBeHidden();
  await expect(page.locator(".dock")).toBeHidden();
  const viewport = page.viewportSize()!;
  await expect
    .poll(() => frame.boundingBox())
    .toEqual({ x: 0, y: 0, width: viewport.width, height: viewport.height });
  await frame.getByRole("button", { name: "Restore System Info" }).click();
  await expect(page.locator(".sysbar")).toBeVisible();
  await expect(page.locator(".dock")).toBeVisible();
});

test("category menus support keyboard selection and resetting the filter", async ({
  page,
}) => {
  for (const path of ["/skills", "/projects"]) {
    await page.goto(path);
    const menu = page
      .getByRole("region", {
        name: path === "/skills" ? "Package Manager" : "Project Explorer",
        exact: true,
      })
      .getByRole("combobox", { name: "Category" });
    await menu.focus();
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("option", { name: "All categories" }),
    ).toBeFocused();
    await page.keyboard.press("End");
    await expect(page.getByRole("option").last()).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(menu).not.toHaveText("All categories");
    await menu.click();
    await page.getByRole("option", { name: "All categories" }).click();
    await expect(menu).toHaveText("All categories");
  }
});
test("terminal help uses the available width", async ({ page }) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/terminal");
    const input = page.getByRole("textbox", { name: "Terminal command" });
    await input.fill("help");
    await input.press("Enter");
    const header = (
      await page.locator(".shell [role=status]").innerText()
    ).split("\n")[0];
    expect(header.match(/DESCRIPTION/g)?.length).toBe(width === 390 ? 1 : 2);
    await expect(
      page.getByRole("button", { name: "Run command" }),
    ).toBeDisabled();
    await page.getByRole("region",{name:"Terminal",exact:true}).screenshot({path:test.info().outputPath("terminal-"+width+".png")});
    await input.press("ArrowUp");
    await expect(input).toHaveValue("help");
    await page.getByRole("button", { name: "Clear terminal output" }).click();
    await page.locator(".shell-history summary").click();
    await page
      .locator(".shell-history-menu")
      .getByRole("button", { name: "help", exact: true })
      .click();
    await expect(input).toHaveValue("help");
    await expect(input).toBeFocused();
  }
});

test("lock fades over the mounted desktop and honors reduced motion", async ({
  page,
}) => {
  await page.addInitScript(() =>
    sessionStorage.setItem(
      "sys.session",
      JSON.stringify({ phase: "lock", windows: [], history: [], cwd: "/" }),
    ),
  );
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    await page.getByRole("button", { name: /Guest.*unlock/i }).click();
    await expect(page.locator(".desktop")).toBeVisible();
    await expect(page.locator(".startup")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Calendar" })).toBeVisible();
  }
});
