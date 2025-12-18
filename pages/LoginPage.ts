import { Page } from '@playwright/test';
import { LoginPageLocators } from '../locators/locators';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto(LoginPageLocators.loginURL);
  }

  async login(email: string, password: string) {
    await this.page.fill(LoginPageLocators.inputEmail, email);
    await this.page.fill(LoginPageLocators.inputPassword, password);
    await this.page.click(LoginPageLocators.loginButton);
  }

  get passwordField() {
    return this.page.locator(LoginPageLocators.inputPassword);
  }
}
