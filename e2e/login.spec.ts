import { test, expect } from "@playwright/test";

test.describe("Login Flow", () => {
  test("should show the login page", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByText("Sign in to your account")).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Password")).toBeVisible();
  });

  test("should have Sign In link on landing page", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Sign In" })).toBeVisible();
  });

  test("should navigate from landing to login page", async ({ page }) => {
    await page.goto("/");
    await page.click("text=Sign In");
    await expect(page).toHaveURL("/login");
  });

  test("should have link to registration from login page", async ({
    page,
  }) => {
    await page.goto("/login");
    await expect(page.getByRole("link", { name: "Create one" })).toBeVisible();
  });

  test("should successfully login with valid credentials", async ({
    page,
  }) => {
    await page.goto("/login");
    await page.fill("#email", "jane@acme.com");
    await page.fill("#password", "hashed_password_1");
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL("/dashboard");
    await expect(page.getByText("Welcome to Acme")).toBeVisible();
  });

  test("should show error for invalid email", async ({ page }) => {
    await page.goto("/login");
    await page.fill("#email", "nonexistent@example.com");
    await page.fill("#password", "SomePassword1");
    await page.click('button[type="submit"]');

    await expect(page.getByText("Invalid email or password")).toBeVisible();
  });

  test("should show error for incorrect password", async ({ page }) => {
    await page.goto("/login");
    await page.fill("#email", "jane@acme.com");
    await page.fill("#password", "WrongPassword123");
    await page.click('button[type="submit"]');

    await expect(page.getByText("Invalid email or password")).toBeVisible();
  });

  test("should show error for empty fields", async ({ page }) => {
    await page.goto("/login");
    await page.click('button[type="submit"]');

    await expect(page.getByRole("alert")).toBeVisible();
  });

  test("should navigate to registration page when clicking Create one link", async ({
    page,
  }) => {
    await page.goto("/login");
    await page.click("text=Create one");
    await expect(page).toHaveURL("/register");
  });
});
