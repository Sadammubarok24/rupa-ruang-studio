import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  CALC_PROJECT_TYPES,
  CALC_REGIONS,
  CALC_TIERS,
  calculateProjectEstimate,
  formatRupiahCompact,
} from '../src/utils/calculator.ts'
import { formatLocalIsoDate, generateUpcomingWeekdays } from '../src/utils/schedule.ts'

describe('formatRupiahCompact', () => {
  it('formats values near 1 billion as M instead of Rp 1000 Jt', () => {
    assert.equal(formatRupiahCompact(999_600_000), 'Rp 1,00 M')
    assert.equal(formatRupiahCompact(999_500_000), 'Rp 1,00 M')
    assert.equal(formatRupiahCompact(999_400_000), 'Rp 999 Jt')
  })

  it('handles zero, negative, and non-finite inputs safely', () => {
    assert.equal(formatRupiahCompact(0), 'Rp 0')
    assert.equal(formatRupiahCompact(-500_000), 'Rp 0')
    assert.equal(formatRupiahCompact(Number.NaN), 'Rp 0')
  })
})

describe('calculateProjectEstimate', () => {
  it('always produces breakdown percentages summing to 100 across all project types', () => {
    for (const type of CALC_PROJECT_TYPES) {
      for (const tier of CALC_TIERS) {
        for (const region of CALC_REGIONS) {
          const result = calculateProjectEstimate({
            projectType: type.id,
            areaSqm: 180,
            floors: 2,
            tier: tier.id,
            region: region.id,
          })
          const sum = result.breakdown.reduce((acc, item) => acc + item.percentage, 0)
          assert.equal(sum, 100, `Breakdown sum should be 100 for ${type.id}/${tier.id}/${region.id}`)
          assert.ok(result.minTotal > 0 && result.maxTotal > result.minTotal)
          assert.ok(result.durationMaxMonths > result.durationMinMonths)
        }
      }
    }
  })

  it('guards against zero, negative, or NaN areas', () => {
    const zeroResult = calculateProjectEstimate({
      projectType: 'renovasi',
      areaSqm: 0,
      floors: 1,
      tier: 'standar',
      region: 'bandung',
    })
    const nanResult = calculateProjectEstimate({
      projectType: 'renovasi',
      areaSqm: Number.NaN,
      floors: 1,
      tier: 'standar',
      region: 'bandung',
    })
    assert.ok(zeroResult.minTotal > 0)
    assert.equal(zeroResult.minTotal, nanResult.minTotal)
    assert.ok(!zeroResult.summaryText.includes('NaN'))
  })
})

describe('generateUpcomingWeekdays', () => {
  it('skips Sundays and formats local dates without UTC midnight drift', () => {
    // Saturday 00:30 local time — toISOString() in UTC+7 would shift to Friday!
    const saturdayEarlyMorning = new Date(2026, 11, 26, 0, 30, 0)
    assert.equal(formatLocalIsoDate(saturdayEarlyMorning), '2026-12-26')

    const days = generateUpcomingWeekdays(saturdayEarlyMorning, 6)
    assert.equal(days.length, 6)
    // Next day is Sunday Dec 27 (skipped), so first available must be Monday Dec 28
    assert.equal(days[0].value, '2026-12-28')
    assert.equal(days[5].value, '2027-01-02')
  })
})
