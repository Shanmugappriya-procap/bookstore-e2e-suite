import { test } from '@playwright/test'; import { CataloguePage } from './pages/catalogue.page';
test('the classics category page lists products', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/classics_6/index.html'); await cat.expectLoaded(); });
