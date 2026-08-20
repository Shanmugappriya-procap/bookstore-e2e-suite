import { test } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('the site header links back to the home page', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await page.getByRole('link', { name: /Books to Scrape/i }).click(); await cat.expectLoaded(); });
