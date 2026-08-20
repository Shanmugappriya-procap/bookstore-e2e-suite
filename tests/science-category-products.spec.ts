import { test } from '@playwright/test'; import { CataloguePage } from './pages/catalogue.page';
test('the science category page lists products', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/science_22/index.html'); await cat.expectLoaded(); });
