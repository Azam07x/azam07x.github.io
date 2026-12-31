'use client'

import { RotateCw, X } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { profile } from '@/lib/portfolio'

const facts = [
  { label: 'Goal', value: 'Network Engineer' },
  { label: 'Studying', value: 'MCA, CGPA 8.33' },
  { label: 'Before that', value: 'BCA, First Division' },
  { label: 'Tools', value: 'Packet Tracer, Wireshark, Nmap, Git, Figma' },
  { label: 'Strengths', value: 'Problem solving, quick learning, teamwork' },
  { label: 'Speaks', value: profile.languages.join(', ') },
  { label: 'Off screen', value: profile.hobbies.join(', ') },
]

export function AbilityCard() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [flipped, setFlipped] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setFlipped(false)
          dialog.current?.showModal()
        }}
        className="absolute bottom-8 left-0 h-12 rounded-full border border-ink-muted/40 bg-ink px-6 font-medium text-ink-foreground"
      >
        My ability card
      </button>
      <dialog ref={dialog} aria-label="Ability card" className="m-auto w-80 max-w-[calc(100vw-2rem)] overflow-visible bg-transparent">
        <div className="flex flex-col gap-4 [perspective:1200px]">
          <div className="flip relative aspect-[5/7.4] w-full" data-flipped={flipped}>
            <div
              className="flip-face absolute inset-0 flex flex-col overflow-hidden rounded-2xl bg-card text-card-foreground"
              aria-hidden={flipped}
            >
              <Image
                src="/images/azam-portrait.webp"
                alt="Portrait of Mohd Azam Ansari"
                width={800}
                height={1200}
                className="min-h-0 flex-1 bg-secondary object-cover object-top"
              />
              <div className="bg-ink p-5 text-ink-foreground">
                <h2 className="text-2xl font-semibold">{profile.name}</h2>
                <p className="pt-1 text-ink-muted">Networks, security and web</p>
              </div>
            </div>
            <div
              className="flip-face flip-back absolute inset-0 overflow-y-auto rounded-2xl bg-card p-6 text-card-foreground"
              aria-hidden={!flipped}
            >
              <dl className="flex h-full flex-col justify-between gap-2">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                    <dd className="leading-snug font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setFlipped((current) => !current)}
              className="flex h-11 items-center gap-2 rounded-full bg-card px-5 font-medium text-card-foreground"
            >
              <RotateCw className="size-4" aria-hidden="true" />
              Flip card
            </button>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="flex h-11 items-center gap-2 rounded-full bg-card px-5 font-medium text-card-foreground"
            >
              <X className="size-4" aria-hidden="true" />
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
