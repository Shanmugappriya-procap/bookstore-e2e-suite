import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('category "Science Fiction" keeps its heading after a reload', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await cat.openCategory('Science Fiction'); const url = page.url(); await page.reload(); await expect(page).toHaveURL(url); await expect(page.locator('h1')).toContainText('Science Fiction'); });
