'use client'

import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { story } from '@/lib/portfolio'
import { cn } from '@/lib/utils'

export function Story() {
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const items = Array.from(list.current?.children ?? [])
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target))
        }
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="story" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2 xl:px-0">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 className="text-4xl leading-tight font-semibold text-balance md:text-5xl">{"Let's go back in time."}</h2>
        <p
          key={active}
          aria-hidden="true"
          className="rise hidden pt-4 font-heading text-[10rem] leading-none font-bold tracking-tighter text-primary tabular-nums lg:block"
        >
          {story[active].year}
        </p>
      </div>
      <ol ref={list} className="border-l-2">
        {story.map((entry, index) => (
          <li key={entry.title} className="relative pb-20 pl-8 last:pb-4">
            <span
              aria-hidden="true"
              className={cn(
                'absolute top-1 -left-[9px] size-4 rounded-full border-2 border-background transition-colors',
                index === active ? 'bg-accent' : 'bg-input',
              )}
            />
            <p className="font-medium text-accent">{entry.period}</p>
            <h3 className="pt-2 text-2xl font-semibold text-balance md:text-3xl">{entry.title}</h3>
            <p className="pt-1 text-lg text-muted-foreground">{entry.place}</p>
            <ul className="flex list-disc flex-col gap-2 pt-4 pl-5 leading-relaxed marker:text-input">
              {entry.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {entry.link && (
              <a
                href={entry.link.href}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1 py-2 font-medium underline underline-offset-4"
              >
                {entry.link.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
