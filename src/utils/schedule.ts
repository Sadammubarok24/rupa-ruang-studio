export interface ScheduleDateOption {
  value: string
  label: string
  dayName: string
}

export function formatLocalIsoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function generateUpcomingWeekdays(
  baseDate: Date = new Date(),
  count = 8,
): ScheduleDateOption[] {
  const days: ScheduleDateOption[] = []
  const formatterDay = new Intl.DateTimeFormat('id-ID', { weekday: 'short' })
  const formatterDate = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' })

  const cursor = new Date(
    baseDate.getFullYear(),
    baseDate.getMonth(),
    baseDate.getDate() + 1,
    12,
    0,
    0,
  )

  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      days.push({
        value: formatLocalIsoDate(cursor),
        dayName: formatterDay.format(cursor),
        label: formatterDate.format(cursor),
      })
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  return days
}
