import { Page, Locator, expect } from '@playwright/test';

/** Page object for a single product detail page. */
export class ProductPage {
  readonly page: Page;
  readonly title: Locator;
  readonly price: Locator;
  readonly availability: Locator;
  readonly description: Locator;
  readonly productTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.product_main h1');
    this.price = page.locator('.product_main .price_color');
    this.availability = page.locator('.product_main .availability');
    this.description = page.locator('#product_description ~ p');
    this.productTable = page.locator('table.table-striped tr');
  }

  async openFirstFromCatalogue() {
    await this.page.locator('article.product_pod h3 a').first().click();
  }

  async expectLoaded() {
    await expect(this.title).toBeVisible();
    await expect(this.price).toContainText('£');
  }
}
