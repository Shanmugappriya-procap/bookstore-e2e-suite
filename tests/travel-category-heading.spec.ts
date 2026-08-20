import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('the travel category page has a heading', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/catalogue/category/books/travel_2/index.html'); await expect(page.locator('h1')).toContainText('Travel'); });
