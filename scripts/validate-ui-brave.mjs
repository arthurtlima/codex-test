import { chromium, expect } from "@playwright/test";

const bravePath = "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";
const baseUrl = "http://127.0.0.1:3000";
const headed = process.argv.includes("--headed") || process.env.PLAYWRIGHT_HEADED === "1";

async function checkViewport(page, name, viewport) {
  await page.setViewportSize(viewport);
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Venda seu conhecimento",
  );
  await expect(page.getByRole("link", { name: /garantir acesso/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /histórias reais/i })).toBeVisible();
  await expect(page.getByText("+42% conversão")).toBeVisible();

  const heroImageLoaded = await page
    .getByAltText(/Prévia do painel LaunchKit Pro/i)
    .evaluate((img) => img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0);
  expect(heroImageLoaded).toBe(true);

  const noHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
  );
  expect(noHorizontalOverflow).toBe(true);

  await page.screenshot({
    fullPage: true,
    path: `artifacts/ui-${name}.png`,
  });

  const html = page.locator("html");
  const colorScheme = (await html.getAttribute("data-mui-color-scheme")) ?? "light";
  const nextColorScheme = colorScheme === "dark" ? "light" : "dark";
  const themeToggle = page.getByRole("button", { name: /usar tema (claro|escuro)/i });

  await expect(themeToggle).toBeVisible();
  await expect(themeToggle).toBeEnabled();
  await themeToggle.click();
  await expect(html).toHaveAttribute("data-mui-color-scheme", nextColorScheme);

  const noDarkHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
  );
  expect(noDarkHorizontalOverflow).toBe(true);

  await page.screenshot({
    fullPage: true,
    path: `artifacts/ui-${name}-dark.png`,
  });

  await themeToggle.click();
}

const browser = await chromium.launch({
  executablePath: bravePath,
  headless: !headed,
  slowMo: headed ? 250 : 0,
});

try {
  const page = await browser.newPage();
  await checkViewport(page, "desktop", { width: 1440, height: 1100 });
  await checkViewport(page, "mobile", { width: 390, height: 844 });
  console.log("Brave UI validation passed.");
} finally {
  await browser.close();
}

process.exit(0);
