import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
import { ProductPage } from './pages/product.page';

test('product detail shows a title', async ({ page }) => {
  const cat = new CataloguePage(page);
  const prod = new ProductPage(page);
  await cat.goto('/');
  await prod.openFirstFromCatalogue();
  await prod.expectLoaded();
  await expect(prod.title).toBeVisible();
});
test('product detail shows a price in pounds', async ({ page }) => {
  const cat = new CataloguePage(page);
  const prod = new ProductPage(page);
  await cat.goto('/');
  await prod.openFirstFromCatalogue();
  await prod.expectLoaded();
  await expect(prod.price).toBeVisible();
});
test('product detail shows stock availability', async ({ page }) => {
  const cat = new CataloguePage(page);
  const prod = new ProductPage(page);
  await cat.goto('/');
  await prod.openFirstFromCatalogue();
  await prod.expectLoaded();
  await expect(prod.availability).toBeVisible();
});
test('product detail lists the product information table', async ({ page }) => {
  const cat = new CataloguePage(page);
  const prod = new ProductPage(page);
  await cat.goto('/');
  await prod.openFirstFromCatalogue();
  expect(await prod.productTable.count()).toBeGreaterThan(3);
});

test('breadcrumb returns from product detail to the catalogue', async ({ page }) => {
  const cat = new CataloguePage(page);
  const prod = new ProductPage(page);
  await cat.goto('/');
  await prod.openFirstFromCatalogue();
  await page.locator('.breadcrumb a', { hasText: 'Home' }).click();
  await cat.expectLoaded();
});
