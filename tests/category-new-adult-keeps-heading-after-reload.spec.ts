import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('category "New Adult" keeps its heading after a reload', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await cat.openCategory('New Adult'); const url = page.url(); await page.reload(); await expect(page).toHaveURL(url); await expect(page.locator('h1')).toContainText('New Adult'); });
