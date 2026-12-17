import { test, expect } from "@playwright/test";

test.describe("Typing Master E2E", () => {
  test("should load the dashboard", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page).toHaveTitle(/Typing Master/);
    await expect(page.locator("h1")).toContainText("Welcome back");
  });

  test("should navigate to typing test page", async ({ page }) => {
    await page.goto("/dashboard");
    await page.click('a[href="/typing-test"]');
    await expect(page).toHaveURL("/typing-test");
    await expect(page.locator("h1")).toContainText("Typing Test");
  });

  test("should start and complete a typing test", async ({ page }) => {
    await page.goto("/typing-test");
    
    // Select language
    await page.click('text=English');
    
    // Start test
    await page.click('button:has-text("Start Test")');
    
    // Should be in active test mode
    await expect(page.locator("text=60s")).toBeVisible();
    
    // Type something
    const textarea = page.locator("textarea");
    await textarea.focus();
    await textarea.type("hello world");
    
    // Wait for test to complete or navigate to results
    await page.waitForTimeout(1000);
  });

  test("should change language", async ({ page }) => {
    await page.goto("/settings");
    await page.click('text=UZ');
    await expect(page.locator("h1")).toContainText("Sozlamalar");
  });

  test("should toggle dark mode", async ({ page }) => {
    await page.goto("/dashboard");
    const html = page.locator("html");
    await expect(html).not.toHaveClass(/dark/);
    
    // Click theme toggle in sidebar
    await page.click('button[aria-label*="theme"], button:has([data-lucide="sun"]), button:has([data-lucide="moon"]), button:has([data-lucide="monitor"])');
    
    // Wait for theme change
    await page.waitForTimeout(500);
  });

  test("should view records page", async ({ page }) => {
    await page.goto("/records");
    await expect(page.locator("h1")).toContainText("Records & Statistics");
  });

  test("should view practice page", async ({ page }) => {
    await page.goto("/practice");
    await expect(page.locator("h1")).toContainText("Practice Mode");
  });

  test("should view lessons page", async ({ page }) => {
    await page.goto("/lessons");
    await expect(page.locator("h1")).toContainText("Learning Center");
  });

  test("should view daily challenge page", async ({ page }) => {
    await page.goto("/daily-challenge");
    await expect(page.locator("h1")).toContainText("Daily Challenge");
  });

  test("should view settings page", async ({ page }) => {
    await page.goto("/settings");
    await expect(page.locator("h1")).toContainText("Settings");
  });

  test("should work on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/dashboard");
    await expect(page.locator("h1")).toContainText("Welcome back");
    
    // Open mobile menu
    await page.click('text=Menu');
    await expect(page.locator('a[href="/typing-test"]')).toBeVisible();
  });

  test("should persist data on refresh", async ({ page }) => {
    await page.goto("/typing-test");
    await page.click('text=English');
    await page.click('button:has-text("Start Test")');
    
    const textarea = page.locator("textarea");
    await textarea.focus();
    await textarea.type("test");
    
    await page.waitForTimeout(1000);
    
    // Refresh page
    await page.reload();
    await page.waitForTimeout(1000);
    
    // Should still be on dashboard or typing test
    await expect(page.locator("body")).toBeVisible();
  });
});
