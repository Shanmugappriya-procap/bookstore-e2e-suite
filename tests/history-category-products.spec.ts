import { test } from '@playwright/test'; import { CataloguePage } from './pages/catalogue.page';
test('the history category page lists products', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/history_32/index.html'); await cat.expectLoaded(); });
