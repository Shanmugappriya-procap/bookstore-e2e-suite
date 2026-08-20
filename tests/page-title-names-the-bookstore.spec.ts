import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('the page title names the bookstore', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await expect(page).toHaveTitle(/Books to Scrape/i); });
