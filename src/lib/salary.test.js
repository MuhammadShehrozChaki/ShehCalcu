import { describe, expect, it } from 'vitest'
import {
  calculateSalaryIncrement,
  formatMoney,
  formatPercent,
  parseSalaryAmount,
  validateSalaryInputs,
} from './salary.js'

describe('salary increment', () => {
  it('parses numeric salary strings', () => {
    expect(parseSalaryAmount('50000')).toBe(50000)
    expect(parseSalaryAmount('50,000.50')).toBe(50000.5)
    expect(parseSalaryAmount('abc')).toBeNull()
    expect(parseSalaryAmount('')).toBeNull()
  })

  it('adds increment amount to current salary', () => {
    const result = calculateSalaryIncrement({
      currentAmount: 80000,
      incrementValue: 8000,
      mode: 'amount',
      period: 'monthly',
    })
    expect(result.ok).toBe(true)
    expect(result.newAmount).toBe(88000)
    expect(result.amount).toBe(8000)
    expect(result.percentage).toBeCloseTo(10)
    expect(result.direction).toBe('increase')
  })

  it('applies percentage raise to current salary', () => {
    const result = calculateSalaryIncrement({
      currentAmount: 80000,
      incrementValue: 20,
      mode: 'percentage',
      period: 'monthly',
    })
    expect(result.ok).toBe(true)
    expect(result.newAmount).toBe(96000)
    expect(result.amount).toBe(16000)
    expect(result.percentage).toBeCloseTo(20)
  })

  it('supports new-salary comparison mode', () => {
    const result = calculateSalaryIncrement({
      currentAmount: 100000,
      incrementValue: 110000,
      mode: 'newSalary',
      period: 'annual',
    })
    expect(result.amount).toBe(10000)
    expect(result.percentage).toBeCloseTo(10)
    expect(result.newAmount).toBe(110000)
  })

  it('handles salary decreases by negative amount', () => {
    const result = calculateSalaryIncrement({
      currentAmount: 100,
      incrementValue: -20,
      mode: 'amount',
      period: 'monthly',
    })
    expect(result.newAmount).toBe(80)
    expect(result.percentage).toBeCloseTo(-20)
    expect(result.direction).toBe('decrease')
  })

  it('blocks division by zero', () => {
    expect(
      calculateSalaryIncrement({ currentAmount: 0, incrementValue: 100, mode: 'amount' }).ok,
    ).toBe(false)
    expect(
      validateSalaryInputs({ current: '0', incrementValue: '100', mode: 'amount' }).errors.current,
    ).toMatch(/greater than zero/i)
  })

  it('rejects empty and invalid inputs', () => {
    expect(validateSalaryInputs({ current: '', incrementValue: '10', mode: 'amount' }).errors.current).toBeTruthy()
    expect(
      validateSalaryInputs({ current: '80000', incrementValue: '', mode: 'percentage' }).errors.increment,
    ).toMatch(/percentage/i)
    expect(
      validateSalaryInputs({ current: '80000', incrementValue: '-90000', mode: 'amount' }).errors.increment,
    ).toMatch(/below zero/i)
  })

  it('formats currency and percent', () => {
    expect(formatMoney(1234.5, 'USD')).toContain('1,234.50')
    expect(formatPercent(12.345)).toBe('+12.35%')
    expect(formatPercent(-5)).toBe('-5.00%')
  })
})
