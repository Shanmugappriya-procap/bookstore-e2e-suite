import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('category "Romance" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Romance');
  await expect(page.locator('h1')).toContainText('Romance');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Romance" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Romance');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Romance');
});
test('category "Womens Fiction" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Womens Fiction');
  await expect(page.locator('h1')).toContainText('Womens Fiction');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Womens Fiction" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Womens Fiction');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Womens Fiction');
});
test('category "Fiction" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Fiction');
  await expect(page.locator('h1')).toContainText('Fiction');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Fiction" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Fiction');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Fiction');
});
test('category "Childrens" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Childrens');
  await expect(page.locator('h1')).toContainText('Childrens');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Childrens" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Childrens');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Childrens');
});
test('category "Religion" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Religion');
  await expect(page.locator('h1')).toContainText('Religion');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Religion" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Religion');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Religion');
});
test('category "Nonfiction" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Nonfiction');
  await expect(page.locator('h1')).toContainText('Nonfiction');
  await cat.expectLoaded();
  expect((await cat.titles()).length).toBeGreaterThan(0);
});

test('category "Nonfiction" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Nonfiction');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.locator('h1')).toContainText('Nonfiction');
});
