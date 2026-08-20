import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('the travel category page has a heading', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/travel_2/index.html');
  await expect(page.locator('h1')).toContainText('Travel');
});
test('the mystery category page lists products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/mystery_3/index.html');
  await cat.expectLoaded();
});
test('the classics category page lists products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/classics_6/index.html');
  await cat.expectLoaded();
});
test('the poetry category page lists products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/poetry_23/index.html');
  await cat.expectLoaded();
});
test('the history category page lists products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/history_32/index.html');
  await cat.expectLoaded();
});
test('the horror category page lists products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/horror_31/index.html');
  await cat.expectLoaded();
});
test('the music category page lists products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/music_14/index.html');
  await cat.expectLoaded();
});
test('the fiction category page lists products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/fiction_10/index.html');
  await cat.expectLoaded();
});
test('the romance category page lists products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/romance_8/index.html');
  await cat.expectLoaded();
});
test('the science category page lists products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/science_22/index.html');
  await cat.expectLoaded();
});
test('the art category page lists products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/art_25/index.html');
  await cat.expectLoaded();
});
test('the philosophy category page lists products', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/catalogue/category/books/philosophy_7/index.html');
  await cat.expectLoaded();
});
