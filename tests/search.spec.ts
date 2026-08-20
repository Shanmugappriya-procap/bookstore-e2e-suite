import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('the catalogue exposes a stable product count on page one', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  expect(await cat.products.count()).toBe(20);
});

test('product titles on page one are unique', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  const titles = await cat.titles();
  expect(new Set(titles).size).toBe(titles.length);
});

test('every product on page one carries a price', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  const prices = await cat.products.locator('.price_color').allTextContents();
  expect(prices.every((p) => p.includes('£'))).toBe(true);
});

test('the next link advances to page two', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.nextLink.click();
  await expect(page).toHaveURL(/page-2\.html/);
});

test('page two offers a previous link back', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/page-2.html');
  await page.locator('li.previous a').click();
  await expect(page).toHaveURL(/(index|page-1)\.html|\/$/);
});
