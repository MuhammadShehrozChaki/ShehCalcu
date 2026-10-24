import { test, expect } from '@playwright/test'
import { companyFields, openTool, todayIso } from './helpers.js'

test.describe('Work Experience Calculator – dates', () => {
  test.beforeEach(async ({ page }) => {
    await openTool(page, 'Work Experience Calculator')
  })

  test('accepts start and end dates and shows correct duration', async ({ page }) => {
    const fields = companyFields(page)
    await fields.company.fill('Acme Corp')
    await fields.doj.fill('2020-01-01')
    await fields.lwd.fill('2020-12-31')

    await expect(fields.doj).toHaveValue('2020-01-01')
    await expect(fields.lwd).toHaveValue('2020-12-31')

    await page.getByRole('button', { name: /Calculate Experience/i }).click()

    const result = page.locator('#result')
    await expect(result).toBeVisible()
    await expect(result.locator('.result-figure')).toHaveText(/1 Year 0 Months 0 Days/i)
    await expect(result.getByText(/Acme Corp/i)).toBeVisible()
    await expect(result.getByText(/01 Jan 2020/i)).toBeVisible()
    await expect(result.getByText(/31 Dec 2020/i)).toBeVisible()
  })

  test('Present / Today checkbox fills current date and uses it in calculation', async ({ page }) => {
    const fields = companyFields(page)
    const today = todayIso()

    await fields.doj.fill('2024-01-01')
    await fields.present.check()

    await expect(fields.present).toBeChecked()
    await expect(fields.lwd).toBeDisabled()
    await expect(fields.lwd).toHaveValue(today)

    await page.getByRole('button', { name: /Calculate Experience/i }).click()

    const result = page.locator('#result')
    await expect(result).toBeVisible()
    await expect(result.getByText(/Present/i)).toBeVisible()
    await expect(result.locator('.result-figure')).toContainText(/Year|Month|Day/i)
  })

  test('shows validation when dates are missing', async ({ page }) => {
    await page.getByRole('button', { name: /Calculate Experience/i }).click()

    await expect(page.getByRole('alert').filter({ hasText: /joining date/i })).toBeVisible()
    await expect(page.getByRole('alert').filter({ hasText: /last working date|Present/i })).toBeVisible()
    await expect(page.locator('#result')).toHaveCount(0)
  })

  test('shows validation when end date is before start date', async ({ page }) => {
    const fields = companyFields(page)
    await fields.doj.fill('2024-06-01')
    await fields.lwd.fill('2024-05-01')

    await page.getByRole('button', { name: /Calculate Experience/i }).click()

    await expect(
      page.getByRole('alert').filter({ hasText: /cannot be earlier than the joining date/i }),
    ).toBeVisible()
  })

  test('company name is optional', async ({ page }) => {
    const fields = companyFields(page)
    await fields.doj.fill('2023-01-01')
    await fields.lwd.fill('2023-01-31')

    await page.getByRole('button', { name: /Calculate Experience/i }).click()

    const result = page.locator('#result')
    await expect(result).toBeVisible()
    await expect(result.getByText(/Company 1/i)).toBeVisible()
    await expect(result.locator('.result-figure')).toHaveText(/0 Years 1 Month 0 Days/i)
  })

  test('handles leap-year range correctly', async ({ page }) => {
    const fields = companyFields(page)
    await fields.doj.fill('2020-01-01')
    await fields.lwd.fill('2020-12-31')

    await page.getByRole('button', { name: /Calculate Experience/i }).click()

    await expect(page.locator('#result .result-figure')).toHaveText(/1 Year 0 Months 0 Days/i)
    await expect(page.locator('#result')).toContainText(/366 Days/i)
  })

  test('counts overlapping jobs once in the total', async ({ page }) => {
    const first = companyFields(page, 0)
    await first.company.fill('Job A')
    await first.doj.fill('2020-01-01')
    await first.lwd.fill('2021-12-31')

    await page.getByRole('button', { name: /Add Another Company/i }).click()

    const second = companyFields(page, 1)
    await second.company.fill('Job B')
    await second.doj.fill('2021-06-01')
    await second.lwd.fill('2022-12-31')

    await page.getByRole('button', { name: /Calculate Experience/i }).click()

    const result = page.locator('#result')
    await expect(result).toBeVisible()
    // Combined span 1 Jan 2020 – 31 Dec 2022 = 3 years
    await expect(result.locator('.result-figure')).toHaveText(/3 Years 0 Months 0 Days/i)
    await expect(result.getByText(/Overlapping dates were counted once/i)).toBeVisible()
  })

  test('unchecking Present re-enables last working date', async ({ page }) => {
    const fields = companyFields(page)
    await fields.doj.fill('2024-01-01')
    await fields.present.check()
    await expect(fields.lwd).toBeDisabled()

    await fields.present.uncheck()
    await expect(fields.lwd).toBeEnabled()
  })
})
