import { expect, test } from '@playwright/test'

test.describe('Keyboard and screen-reader basics', () => {
  test('the first Tab stop is a skip link that jumps to the main content', async ({ page }) => {
    await page.goto('/in')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Skip to main content' })
    await expect(skip).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#main-content$/)
  })

  test('the header search box has an accessible name', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/in')
    await expect(page.getByRole('searchbox', { name: 'Search stores, coupons and deals' }).first()).toBeVisible()
  })

  test('Escape closes the mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/in')
    const toggle = page.getByRole('button', { name: 'Toggle Navigation Menu' })
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Escape')
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  test('the pages have exactly one h1', async ({ page }) => {
    for (const path of ['/in', '/in/stores', '/in/coupons', '/in/deals', '/in/about']) {
      await page.goto(path)
      await expect(page.locator('h1'), path).toHaveCount(1)
    }
  })
})
