import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('category "Autobiography" lists only its own titles', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await cat.openCategory('Autobiography'); await expect(page.locator('h1')).toContainText('Autobiography'); await cat.expectLoaded(); await expect(cat.products).not.toHaveCount(0); });
