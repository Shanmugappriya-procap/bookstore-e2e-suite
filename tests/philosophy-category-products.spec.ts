import { test } from '@playwright/test'; import { CataloguePage } from './pages/catalogue.page';
test('the philosophy category page lists products', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/philosophy_7/index.html'); await cat.expectLoaded(); });
