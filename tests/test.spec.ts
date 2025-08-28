import { test, expect } from '@playwright/test';

test.describe('Weather App Flows', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('should search for a city, display its weather, and handle geolocation', async ({ page, context }) => {
    await context.grantPermissions(['geolocation']);

    const searchInput = page.getByPlaceholder('Search for a city...');
    await expect(searchInput).toBeVisible();

    await searchInput.fill('London');
    const londonSuggestion = page.getByText('London, United Kingdom');
    await expect(londonSuggestion).toBeVisible();
    await londonSuggestion.click();
    
    await expect(page.getByRole('heading', { name: 'London' })).toBeVisible();

    await page.getByRole('button', { name: 'Add to favorites' }).click();
    await expect(page.getByRole('button', { name: 'London' })).toBeVisible();

    await page.getByRole('button', { name: 'Use my current location' }).click();
    
    await page.getByRole('button', { name: 'London' }).click();
    
    await expect(page.getByRole('heading', { name: 'London' })).toBeVisible();
  });

  test('should toggle dark mode correctly', async ({ page }) => {
    const themeToggleButton = page.getByLabel('Toggle Theme');
    
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    
    await themeToggleButton.click();
    
    await expect(page.locator('html')).toHaveClass(/dark/);
    
    await themeToggleButton.click();
    
    await expect(page.locator('html')).not.toHaveClass(/dark/);
  });

  test('should switch temperature units from C to F', async ({ page }) => {
    const searchInput = page.getByPlaceholder('Search for a city...');
    await searchInput.fill('Berlin');
    await page.getByText('Berlin, Germany').click();
    await expect(page.getByRole('heading', { name: 'Berlin' })).toBeVisible();

    const tempUnitCelsius = page.locator('span:has-text("°C")').first();
    await expect(tempUnitCelsius).toBeVisible();

    const tempValueElement = page.locator('.text-6xl');
    const initialTempValue = await tempValueElement.textContent();

    const fahrenheitButton = page.getByRole('button', { name: '°F' });
    await fahrenheitButton.click();

    const tempUnitFahrenheit = page.locator('span:has-text("°F")').first();
    await expect(tempUnitFahrenheit).toBeVisible();

    await expect(tempValueElement).not.toHaveText(initialTempValue!);
  });

});