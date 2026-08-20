import { Page, Locator, expect } from '@playwright/test';

/** Page object for the catalogue listing — used by every browsing spec. */
export class CataloguePage {
  readonly page: Page;
  readonly products: Locator;
  readonly nextLink: Locator;
  readonly sidebarCategories: Locator;

  constructor(page: Page) {
    this.page = page;
    this.products = page.locator('article.product_pod');
    this.nextLink = page.locator('li.next a');
    this.sidebarCategories = page.locator('.side_categories ul li ul li a');
  }

  async goto(path = '/') {
    await this.page.goto(path);
  }

  async openCategory(name: string) {
    await this.sidebarCategories.filter({ hasText: name }).first().click();
  }

  async titles(): Promise<string[]> {
    return this.products.locator('h3 a').evaluateAll((els) =>
      els.map((e) => (e as HTMLAnchorElement).title.trim()),
    );
  }

  async expectLoaded() {
    await expect(this.products.first()).toBeVisible();
  }
}
