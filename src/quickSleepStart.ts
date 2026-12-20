import type { SleepSession } from './types'

export const quickSleepStartMinutes = [5, 10, 15] as const
export type QuickSleepStartMinutes = 0 | typeof quickSleepStartMinutes[number]

export function getSleepStartTime(
  sessions: readonly Pick<SleepSession, 'childId' | 'endTime'>[],
  childId: string,
  now: number,
  minutesAgo: QuickSleepStartMinutes,
): number | null {
  const start = now - minutesAgo * 60_000
  const conflicts = sessions.some((session) => session.childId === childId &&
    (session.endTime === null || (minutesAgo > 0 && Date.parse(session.endTime) > start)))
  return conflicts ? null : start
}
