import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('the sidebar lists every top-level category', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); expect(await cat.sidebarCategories.count()).toBeGreaterThan(20); });
