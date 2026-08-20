import { test } from '@playwright/test'; import { CataloguePage } from './pages/catalogue.page';
test('the romance category page lists products', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/romance_8/index.html'); await cat.expectLoaded(); });
