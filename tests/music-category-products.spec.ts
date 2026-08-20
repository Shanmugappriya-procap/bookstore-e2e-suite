import { test } from '@playwright/test'; import { CataloguePage } from './pages/catalogue.page';
test('the music category page lists products', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/music_14/index.html'); await cat.expectLoaded(); });
