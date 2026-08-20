import { test } from '@playwright/test'; import { CataloguePage } from './pages/catalogue.page';
test('the horror category page lists products', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/horror_31/index.html'); await cat.expectLoaded(); });
