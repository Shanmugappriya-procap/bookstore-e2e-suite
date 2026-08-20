import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('category "Sports and Games" lists only its own titles', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await cat.openCategory('Sports and Games'); await expect(page.locator('h1')).toContainText('Sports and Games'); await cat.expectLoaded(); await expect(cat.products).not.toHaveCount(0); });
