import { test } from '@playwright/test'; import { CataloguePage } from './pages/catalogue.page';
test('the art category page lists products', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/art_25/index.html'); await cat.expectLoaded(); });
