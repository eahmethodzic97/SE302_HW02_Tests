import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { HomePageLocators, LoginPageLocators, TestLocators } from '../locators/locators';

test.describe('Sweet Shop – Automated Tests', () => {

  // TC-01
  test('TC-01 Verify Home Page Loads', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();  
    await expect(page).toHaveURL(TestLocators.sweetshopURL);
  });

  // TC-03
  test('TC-03 Verify Add Product to Cart', async ({ page }) => {
    const home = new HomePage(page);

    await home.goto();
    await home.addFirstProductToCart();
    await home.goToCart();

    const basketCount = page.locator(HomePageLocators.basketCount);
    await expect(basketCount).toBeVisible();
    await expect(basketCount).toHaveText('1');

  });

  // TC-02
  test('TC-02 Verify Navigation Menu', async ({ page }) => {
    const home = new HomePage(page);
    
    await home.goto();

    await page.locator(TestLocators.rootLink).click();
    await expect(page).toHaveURL(TestLocators.expectRootURL);

    await home.goToCart();
    await page.locator(TestLocators.basketLink).click();
    await expect(page).toHaveURL(TestLocators.expectBasketURL);
  });

  test.describe('Login Functionality Tests', () => {
  // TC-05
    test('TC-05 Verify Login with Valid Credentials', async ({ page }) => {
      const login = new LoginPage(page);

      await login.goto();
      await login.login(LoginPageLocators.validCredentials.email, LoginPageLocators.validCredentials.password);

      await expect(
        page.getByText(LoginPageLocators.expectValidLoginText)
      ).toBeVisible();
    });
    
    // TC-06
    test('TC-06 Verify Login with Invalid Credentials', async ({ page }) => {
      const login = new LoginPage(page);

      await login.goto();
      await login.login(LoginPageLocators.emptyCredentials.email, LoginPageLocators.emptyCredentials.password);

      await expect(
        page.getByText(LoginPageLocators.expectInvalidEmailText)
      ).toBeVisible();

      await expect(
        page.getByText(LoginPageLocators.expectInvalidPasswordText)
      ).toBeVisible();
    });
  });

  // TC-09
  test('TC-09 Verify Password Field Masking', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await expect(login.passwordField).toHaveAttribute(LoginPageLocators.passwordFieldAttribute, LoginPageLocators.PasswordFieldType);
  });

});
