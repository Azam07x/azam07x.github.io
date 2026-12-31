'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { roles } from '@/lib/portfolio'

export function RoleBoard() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setIndex((current) => (current + 1) % roles.length), 2600)
    return () => clearInterval(timer)
  }, [playing])

  return (
    <div className="w-full max-w-lg pr-3">
      <p className="sr-only">{roles.join(', ')}</p>
      <div className="board relative rounded-xl bg-card text-card-foreground">
        <div className="absolute inset-x-6 -top-3 z-10 flex justify-between" aria-hidden="true">
          {Array.from({ length: 9 }, (_, ring) => (
            <span key={ring} className="h-6 w-2 rounded-full border-2 border-input bg-background" />
          ))}
        </div>
        <div
          key={index}
          aria-hidden="true"
          className="board-leaf rounded-xl bg-card px-5 pt-9 pb-8 font-heading text-[clamp(1.5rem,7.6vw,2.9rem)] leading-none font-semibold tracking-tight whitespace-nowrap"
        >
          {roles[index]}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((current) => !current)}
          aria-label={playing ? 'Pause the role board' : 'Play the role board'}
          className="absolute right-1 bottom-0 flex size-8 items-center justify-center text-muted-foreground hover:text-foreground"
        >
          {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
        </button>
      </div>
    </div>
  )
}
