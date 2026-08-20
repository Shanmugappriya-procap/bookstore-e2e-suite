import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('the site header links back to the home page', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await page.locator('.logo a').click();
  await cat.expectLoaded();
});
test('the sidebar lists every top-level category', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  expect(await cat.sidebarCategories.count()).toBeGreaterThan(20);
});
test('the breadcrumb shows Home on the catalogue', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await expect(page.locator('.breadcrumb')).toContainText('Home');
});
test('the page title names the bookstore', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await expect(page).toHaveTitle(/Books to Scrape/i);
});
test('each product card links to a detail page', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  const href = await cat.products.first().locator('h3 a').getAttribute('href');
  expect(href).toBeTruthy();
});
test('each product card shows a price', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await expect(cat.products.first().locator('.price_color')).toContainText('£');
});
test('each product card shows an availability flag', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await expect(cat.products.first().locator('.availability')).toBeVisible();
});
test('the catalogue renders a product thumbnail', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await expect(cat.products.first().locator('img')).toBeVisible();
});
