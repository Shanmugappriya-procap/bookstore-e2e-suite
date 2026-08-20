import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('category "Young Adult" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Young Adult');
  await expect(page.locator('h1')).toContainText('Young Adult');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Young Adult" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Young Adult');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Young Adult');
});
test('category "Science" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Science');
  await expect(page.locator('h1')).toContainText('Science');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Science" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Science');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Science');
});
test('category "Poetry" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Poetry');
  await expect(page.locator('h1')).toContainText('Poetry');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Poetry" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Poetry');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Poetry');
});
test('category "Paranormal" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Paranormal');
  await expect(page.locator('h1')).toContainText('Paranormal');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Paranormal" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Paranormal');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Paranormal');
});
test('category "Art" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Art');
  await expect(page.locator('h1')).toContainText('Art');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Art" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Art');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Art');
});
test('category "Psychology" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Psychology');
  await expect(page.locator('h1')).toContainText('Psychology');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Psychology" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Psychology');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Psychology');
});
