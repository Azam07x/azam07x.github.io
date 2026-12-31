'use client'

import { useSyncExternalStore } from 'react'

const formatter = new Intl.DateTimeFormat('en-IN', {
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'Asia/Kolkata',
})

const subscribe = (notify: () => void) => {
  const timer = setInterval(notify, 5000)
  return () => clearInterval(timer)
}

export function LocalTime() {
  const time = useSyncExternalStore(
    subscribe,
    () => formatter.format(new Date()),
    () => '',
  )

  return (
    <p className="flex min-h-9 items-center gap-2 text-sm text-muted-foreground">
      Lucknow <span className="font-medium text-foreground tabular-nums">{time}</span>
    </p>
  )
}
