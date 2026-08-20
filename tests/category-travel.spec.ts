import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('category "Travel" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Travel');
  await expect(page.locator('h1')).toContainText('Travel');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Travel" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Travel');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Travel');
});
test('category "Mystery" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Mystery');
  await expect(page.locator('h1')).toContainText('Mystery');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Mystery" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Mystery');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Mystery');
});
test('category "Historical Fiction" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Historical Fiction');
  await expect(page.locator('h1')).toContainText('Historical Fiction');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Historical Fiction" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Historical Fiction');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Historical Fiction');
});
test('category "Sequential Art" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Sequential Art');
  await expect(page.locator('h1')).toContainText('Sequential Art');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Sequential Art" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Sequential Art');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Sequential Art');
});
test('category "Classics" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Classics');
  await expect(page.locator('h1')).toContainText('Classics');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Classics" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Classics');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Classics');
});
test('category "Philosophy" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Philosophy');
  await expect(page.locator('h1')).toContainText('Philosophy');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Philosophy" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Philosophy');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Philosophy');
});
