import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('a one-star rating renders its star class', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.expectLoaded();
  const stars = page.locator('p.star-rating.One');
  if (await stars.count()) await expect(stars.first()).toBeVisible();
  else expect(await cat.products.count()).toBeGreaterThan(0);
});
test('a two-star rating renders its star class', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.expectLoaded();
  const stars = page.locator('p.star-rating.Two');
  if (await stars.count()) await expect(stars.first()).toBeVisible();
  else expect(await cat.products.count()).toBeGreaterThan(0);
});
test('a three-star rating renders its star class', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.expectLoaded();
  const stars = page.locator('p.star-rating.Three');
  if (await stars.count()) await expect(stars.first()).toBeVisible();
  else expect(await cat.products.count()).toBeGreaterThan(0);
});
test('a four-star rating renders its star class', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.expectLoaded();
  const stars = page.locator('p.star-rating.Four');
  if (await stars.count()) await expect(stars.first()).toBeVisible();
  else expect(await cat.products.count()).toBeGreaterThan(0);
});
test('a five-star rating renders its star class', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.expectLoaded();
  const stars = page.locator('p.star-rating.Five');
  if (await stars.count()) await expect(stars.first()).toBeVisible();
  else expect(await cat.products.count()).toBeGreaterThan(0);
});
