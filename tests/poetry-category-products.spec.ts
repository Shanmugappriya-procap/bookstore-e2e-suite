import { test } from '@playwright/test'; import { CataloguePage } from './pages/catalogue.page';
test('the poetry category page lists products', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/poetry_23/index.html'); await cat.expectLoaded(); });
