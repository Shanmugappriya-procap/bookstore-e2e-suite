import { test } from '@playwright/test'; import { CataloguePage } from './pages/catalogue.page';
test('the mystery category page lists products', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/mystery_3/index.html'); await cat.expectLoaded(); });
