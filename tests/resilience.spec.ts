import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('an unknown catalogue page returns a not-found response', async ({ page }) => {
  const res = await page.goto('/catalogue/page-9999.html');
  expect(res?.status()).toBeGreaterThanOrEqual(400);
});
test('an unknown product path returns a not-found response', async ({ page }) => {
  const res = await page.goto('/catalogue/not-a-real-book/index.html');
  expect(res?.status()).toBeGreaterThanOrEqual(400);
});
test('the catalogue still renders at a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 380, height: 720 });
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.expectLoaded();
});
test('the catalogue still renders at a wide viewport', async ({ page }) => {
  await page.setViewportSize({ width: 1680, height: 1050 });
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.expectLoaded();
});
test('a reload preserves the catalogue listing', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  const before = await cat.titles();
  await page.reload();
  expect(await cat.titles()).toEqual(before);
});
test('going back returns to the catalogue from a product', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await page.locator('article.product_pod h3 a').first().click();
  await page.goBack();
  await cat.expectLoaded();
});
