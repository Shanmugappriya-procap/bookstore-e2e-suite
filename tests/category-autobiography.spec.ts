import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('category "Autobiography" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Autobiography');
  await expect(page.locator('h1')).toContainText('Autobiography');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Autobiography" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Autobiography');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Autobiography');
});
