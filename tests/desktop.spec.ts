import { test, expect } from "@playwright/test";
import { projects, contacts, experience, profile } from "../src/data/portfolio";

test("power lifecycle, project navigation and session restore", async ({
  page,
}) => {
  await page.goto("/");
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
  await explorer.getByRole("button", { name: /Maximize/ }).click();
  await explorer.getByRole("button", { name: /Minimize/ }).click();
  await expect(explorer).toBeHidden();
  await page
    .getByRole("button", { name: "Project Explorer", exact: true })
    .click();
  await page.getByRole("button", { name: "Power menu", exact: true }).click();
  await page.getByRole("button", { name: "Lock", exact: true }).click();
  await page.keyboard.press("Enter");
  await expect(
    explorer.getByRole("heading", { name: project.title }),
  ).toBeVisible();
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
