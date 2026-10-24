import { expect } from '@playwright/test'

/** Local calendar ISO date YYYY-MM-DD */
export function todayIso() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export async function openTool(page, toolName) {
  await page.goto('/')
  await page.locator('.tool-card').filter({ hasText: toolName }).click()
  await expect(page.locator('#active-tool')).toBeVisible()
  await expect(page.locator('#active-tool-title')).toContainText(toolName)
}

export function companyFields(page, index = 0) {
  const card = page.locator('#active-tool .company-card').nth(index)
  return {
    card,
    company: card.getByLabel(/Company \/ Employer/i),
    doj: card.getByLabel(/Date of Joining/i),
    lwd: card.getByLabel(/Last Working Date/i),
    present: card.getByRole('checkbox', { name: /^Present$/i }),
  }
}
