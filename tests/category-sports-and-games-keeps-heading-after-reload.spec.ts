import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('category "Sports and Games" keeps its heading after a reload', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await cat.openCategory('Sports and Games'); const url = page.url(); await page.reload(); await expect(page).toHaveURL(url); await expect(page.locator('h1')).toContainText('Sports and Games'); });
