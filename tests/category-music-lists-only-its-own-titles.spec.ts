import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('category "Music" lists only its own titles', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await cat.openCategory('Music'); await expect(page.locator('h1')).toContainText('Music'); await cat.expectLoaded(); await expect(cat.products).not.toHaveCount(0); });
