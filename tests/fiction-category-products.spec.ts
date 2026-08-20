import { test } from '@playwright/test'; import { CataloguePage } from './pages/catalogue.page';
test('the fiction category page lists products', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/fiction_10/index.html'); await cat.expectLoaded(); });
