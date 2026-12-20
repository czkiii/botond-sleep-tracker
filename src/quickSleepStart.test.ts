import { describe, expect, it } from 'vitest'
import { getSleepStartTime, quickSleepStartMinutes } from './quickSleepStart'

const now = Date.parse('2026-12-20T00:03:00Z')
const wakeAt = (minutesAgo: number) => new Date(now - minutesAgo * 60_000).toISOString()

describe('quick sleep start', () => {
  it.each(quickSleepStartMinutes)('starts exactly %i minutes before the tap', (minutes) => {
    expect(getSleepStartTime([], 'a', now, minutes)).toBe(Date.parse(wakeAt(minutes)))
  })
  it('handles midnight without shifting the elapsed duration', () => {
    expect(new Date(getSleepStartTime([], 'a', now, 5)!).toISOString()).toBe('2026-12-19T23:58:00.000Z')
  })
  it('leaves the normal now action intact', () => {
    expect(getSleepStartTime([], 'a', now, 0)).toBe(now)
  })
  it('rejects overlap and allows the exact previous wake boundary', () => {
    const sessions = [{ childId: 'a', endTime: wakeAt(10) }]
    expect(getSleepStartTime(sessions, 'a', now, 15)).toBeNull()
    expect(getSleepStartTime(sessions, 'a', now, 10)).toBe(Date.parse(wakeAt(10)))
  })
  it('blocks a duplicate active sleep only for the selected child', () => {
    const sessions = [{ childId: 'a', endTime: null }]
    expect(getSleepStartTime(sessions, 'a', now, 5)).toBeNull()
    expect(getSleepStartTime(sessions, 'b', now, 5)).toBe(Date.parse(wakeAt(5)))
  })
})
