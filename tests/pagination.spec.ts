import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('page 2 of the catalogue loads its own products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/page-2.html');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
  await expect(page.locator('li.current')).toContainText('2');
});
test('page 3 of the catalogue loads its own products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/page-3.html');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
  await expect(page.locator('li.current')).toContainText('3');
});
test('page 4 of the catalogue loads its own products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/page-4.html');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
  await expect(page.locator('li.current')).toContainText('4');
});
test('page 5 of the catalogue loads its own products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/page-5.html');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
  await expect(page.locator('li.current')).toContainText('5');
});
test('page 10 of the catalogue loads its own products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/page-10.html');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
  await expect(page.locator('li.current')).toContainText('10');
});
test('page 20 of the catalogue loads its own products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/page-20.html');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
  await expect(page.locator('li.current')).toContainText('20');
});
test('page 30 of the catalogue loads its own products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/page-30.html');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
  await expect(page.locator('li.current')).toContainText('30');
});
test('page 40 of the catalogue loads its own products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/page-40.html');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
  await expect(page.locator('li.current')).toContainText('40');
});
test('page 50 of the catalogue loads its own products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/page-50.html');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
  await expect(page.locator('li.current')).toContainText('50');
});
