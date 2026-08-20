import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('the breadcrumb shows Home on the catalogue', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await expect(page.locator('.breadcrumb')).toContainText('Home'); });
