import { test, expect } from '@playwright/test'
import { openTool, todayIso } from './helpers.js'

test.describe('Work Anniversary Calculator – dates', () => {
  test('Today mode calculates service and next anniversary', async ({ page }) => {
    await openTool(page, 'Work Anniversary Calculator')

    await page.getByLabel(/Joining Date/i).fill('2023-01-01')
    await expect(page.getByRole('button', { name: 'Today' })).toHaveAttribute('aria-pressed', 'true')

    await page.getByRole('button', { name: /Calculate Anniversary/i }).click()

    const result = page.locator('#active-tool .inline-result')
    await expect(result).toBeVisible()
    await expect(result.getByText(/\d+ years?, \d+ months?, \d+ days?/i)).toBeVisible()
    await expect(result.getByText(/Next Anniversary/i)).toBeVisible()
    await expect(result.getByText(/Days Remaining/i)).toBeVisible()
  })

  test('Custom Date mode validates joining after calculation date', async ({ page }) => {
    await openTool(page, 'Work Anniversary Calculator')

    await page.getByRole('button', { name: /Custom Date/i }).click()
    // Joining after as-of, but still on/before today so the date input accepts it.
    await page.getByLabel(/Joining Date/i).fill('2025-06-01')
    await page.getByLabel(/Custom calculation date/i).fill('2025-01-01')

    await page.getByRole('button', { name: /Calculate Anniversary/i }).click()

    await expect(page.locator('#active-tool').getByRole('alert')).toContainText(/cannot be after/i)
  })

  test('Custom Date mode returns exact known duration', async ({ page }) => {
    await openTool(page, 'Work Anniversary Calculator')

    await page.getByRole('button', { name: /Custom Date/i }).click()
    await page.getByLabel(/Joining Date/i).fill('2023-01-01')
    await page.getByLabel(/Custom calculation date/i).fill('2025-10-16')

    await page.getByRole('button', { name: /Calculate Anniversary/i }).click()

    await expect(page.locator('#active-tool .result-figure')).toHaveText(/2 years, 9 months, 15 days/i)
    await expect(page.locator('#active-tool')).toContainText(/01 Jan 2026/i)
  })
})

test.describe('Notice Period Calculator – dates', () => {
  test('calendar days from resignation date', async ({ page }) => {
    await openTool(page, 'Notice Period Calculator')

    await page.getByLabel(/Resignation Date/i).fill('2026-01-01')
    await page.getByLabel(/Notice Period \(Days\)/i).fill('30')

    await page.getByRole('button', { name: /Calculate Last Day/i }).click()

    const result = page.locator('#active-tool .inline-result')
    await expect(result).toBeVisible()
    await expect(result.getByText(/31 Jan 2026/i)).toBeVisible()
    await expect(result.getByText(/30 calendar days/i)).toBeVisible()
  })

  test('shows validation for missing resignation date', async ({ page }) => {
    await openTool(page, 'Notice Period Calculator')
    await page.getByRole('button', { name: /Calculate Last Day/i }).click()
    await expect(page.getByRole('alert')).toContainText(/resignation date/i)
  })
})

test.describe('Salary Increment Calculator', () => {
  test('adds increment amount to current salary', async ({ page }) => {
    await openTool(page, 'Salary Increment Calculator')

    await page.getByRole('button', { name: /^Amount$/i }).click()
    await page.getByLabel(/Current Salary/i).fill('80000')
    await page.getByLabel(/Increment Amount/i).fill('8000')

    await page.getByRole('button', { name: /Calculate Increment/i }).click()

    const result = page.locator('#active-tool .inline-result')
    await expect(result).toBeVisible()
    await expect(result.locator('.result-figure')).toContainText(/88,000/)
    await expect(result).toContainText(/8,000/)
    await expect(result).toContainText(/10\.00%/)
  })

  test('applies percentage raise to current salary', async ({ page }) => {
    await openTool(page, 'Salary Increment Calculator')

    await page.getByRole('button', { name: /^Percentage$/i }).click()
    await page.getByLabel(/Current Salary/i).fill('80000')
    await page.getByLabel(/Increment Percentage/i).fill('20')

    await page.getByRole('button', { name: /Calculate Increment/i }).click()

    const result = page.locator('#active-tool .inline-result')
    await expect(result).toBeVisible()
    await expect(result.locator('.result-figure')).toContainText(/96,000/)
    await expect(result).toContainText(/16,000/)
    await expect(result).toContainText(/20\.00%/)
  })

  test('blocks zero current salary', async ({ page }) => {
    await openTool(page, 'Salary Increment Calculator')
    await page.getByLabel(/Current Salary/i).fill('0')
    await page.getByLabel(/Increment Amount/i).fill('100')
    await page.getByRole('button', { name: /Calculate Increment/i }).click()
    await expect(page.getByRole('alert')).toContainText(/greater than zero/i)
  })
})

test.describe('Career Gap Calculator – dates', () => {
  test('measures a gap between jobs', async ({ page }) => {
    await openTool(page, 'Career Gap Calculator')

    const card = page.locator('#active-tool .company-card').first()
    await card.getByLabel(/Previous Job End Date/i).fill('2023-01-31')
    await card.getByLabel(/Next Job Start Date/i).fill('2023-03-01')

    await page.getByRole('button', { name: /Calculate Gaps/i }).click()

    const result = page.locator('#active-tool .inline-result')
    await expect(result).toBeVisible()
    await expect(result.getByText(/0 years, 1 month, 0 days/i)).toBeVisible()
  })

  test('reports no gap for consecutive jobs', async ({ page }) => {
    await openTool(page, 'Career Gap Calculator')

    const card = page.locator('#active-tool .company-card').first()
    await card.getByLabel(/Previous Job End Date/i).fill('2023-01-31')
    await card.getByLabel(/Next Job Start Date/i).fill('2023-02-01')

    await page.getByRole('button', { name: /Calculate Gaps/i }).click()

    await expect(page.locator('#active-tool .inline-result')).toContainText(/No gap/i)
  })
})

test.describe('Present uses live local today', () => {
  test('Present value matches browser local date', async ({ page }) => {
    await openTool(page, 'Work Experience Calculator')
    const fields = page.locator('#active-tool .company-card').first()
    await fields.getByRole('checkbox', { name: /^Present$/i }).check()
    await expect(fields.getByLabel(/Last Working Date/i)).toHaveValue(todayIso())
  })
})
