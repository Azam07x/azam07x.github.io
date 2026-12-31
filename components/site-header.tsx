'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useRef } from 'react'
import { CableSwitch } from '@/components/cable-switch'
import { LocalTime } from '@/components/local-time'
import { fields, profile } from '@/lib/portfolio'

export function SiteHeader() {
  const menu = useRef<HTMLDialogElement>(null)
  const close = () => menu.current?.close()

  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-sm transition-colors">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 pr-20 pl-5 md:pl-8 xl:px-0">
        <button
          type="button"
          onClick={() => menu.current?.showModal()}
          className="flex h-11 items-center gap-2 rounded-xl border bg-card px-4 font-medium text-card-foreground"
        >
          <Menu className="size-4" aria-hidden="true" />
          Menu
        </button>
        <LocalTime />
      </div>
      <CableSwitch />

      <dialog
        ref={menu}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink text-ink-foreground"
      >
        <div className="mx-auto flex min-h-full max-w-6xl flex-col gap-10 px-5 py-4 md:px-8 xl:px-0">
          <button
            type="button"
            onClick={close}
            className="flex h-11 items-center gap-2 self-start rounded-xl border border-ink-muted/40 px-4 font-medium focus-visible:outline-ink-foreground"
          >
            <X className="size-4" aria-hidden="true" />
            Close
          </button>
          <nav aria-label="Main" className="flex flex-col gap-2 font-heading text-4xl font-semibold tracking-tight md:text-6xl">
            <Link href="/" onClick={close} className="w-fit py-1 hover:text-ink-muted">
              Home
            </Link>
            {fields.map((field) => (
              <Link key={field.slug} href={`/work/${field.slug}`} onClick={close} className="w-fit py-1 hover:text-ink-muted">
                {field.title}
              </Link>
            ))}
            <Link href="/#story" onClick={close} className="w-fit py-1 hover:text-ink-muted">
              My story
            </Link>
            <Link href="/#contact" onClick={close} className="w-fit py-1 hover:text-ink-muted">
              Contact
            </Link>
          </nav>
          <a href={`mailto:${profile.email}`} className="mt-auto w-fit py-3 text-ink-muted hover:text-ink-foreground">
            {profile.email}
          </a>
        </div>
      </dialog>
    </header>
  )
}
