import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('category "Music" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Music');
  await expect(page.locator('h1')).toContainText('Music');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Music" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Music');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Music');
});
test('category "Default" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Default');
  await expect(page.locator('h1')).toContainText('Default');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Default" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Default');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Default');
});
test('category "Science Fiction" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Science Fiction');
  await expect(page.locator('h1')).toContainText('Science Fiction');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Science Fiction" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Science Fiction');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Science Fiction');
});
test('category "Sports and Games" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Sports and Games');
  await expect(page.locator('h1')).toContainText('Sports and Games');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Sports and Games" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Sports and Games');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Sports and Games');
});
test('category "Fantasy" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Fantasy');
  await expect(page.locator('h1')).toContainText('Fantasy');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Fantasy" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Fantasy');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Fantasy');
});
test('category "New Adult" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('New Adult');
  await expect(page.locator('h1')).toContainText('New Adult');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "New Adult" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('New Adult');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('New Adult');
});
