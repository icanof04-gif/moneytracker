import { describe, expect, it } from 'vitest'
import { isValidDateString } from './date.js'

describe('isValidDateString', () => {
  it('accepts a real calendar date in the expected format', () => {
    expect(isValidDateString('2026-12-22')).toBe(true)
  })

  it('rejects malformed and impossible calendar dates', () => {
    expect(isValidDateString('2026-2-22')).toBe(false)
    expect(isValidDateString('2026-02-31')).toBe(false)
  })
})
