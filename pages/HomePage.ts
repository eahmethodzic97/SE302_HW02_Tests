import { Page, expect } from '@playwright/test';
import { HomePageLocators } from '../locators/locators';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto(HomePageLocators.rootURL);
    await this.page.waitForSelector(HomePageLocators.card);
  }

  async addFirstProductToCart() {
    const firstAddButton = this.page.locator(HomePageLocators.firstProductButton);

    await firstAddButton.scrollIntoViewIfNeeded();
    await firstAddButton.click();
  }

  async goToCart() {
    await this.page.getByRole('link', { name: HomePageLocators.basketName }).click();
  }

}
