import { ArrowRight, Download } from 'lucide-react'
import Image from 'next/image'
import { AbilityCard } from '@/components/ability-card'
import { RoleBoard } from '@/components/role-board'
import { profile } from '@/lib/portfolio'

export function Hero() {
  return (
    <section className="overflow-hidden border-b">
      <div className="mx-auto grid max-w-6xl items-end gap-8 px-5 pt-8 md:px-8 lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-[1.05fr_1fr] xl:px-0">
        <div className="rise flex flex-col items-start gap-8 lg:self-center lg:pb-12">
          <h1 className="text-5xl leading-none font-semibold text-balance md:text-7xl">
            {"Hi, I'm Azam."}
            <span className="block pt-2 text-muted-foreground">An aspiring</span>
          </h1>
          <RoleBoard />
          <p className="max-w-lg pt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
            MCA student at Integral University, Lucknow. I enjoy learning new technologies and building practical
            projects, and my goal is to become a skilled network engineer.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="flex h-12 items-center gap-3 rounded-full bg-ink px-6 font-medium text-ink-foreground dark:bg-primary dark:text-primary-foreground"
            >
              Hire me
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href={profile.resume} download className="flex h-12 items-center gap-2 rounded-full border border-input px-6 font-medium hover:bg-card">
              <Download className="size-4" aria-hidden="true" />
              Resume
            </a>
          </div>
        </div>
        <div className="rise relative mx-auto w-full max-w-md [animation-delay:150ms] lg:max-w-none">
          <Image
            src="/images/azam-hero.webp"
            alt="Mohd Azam Ansari in a navy suit and red patterned tie"
            width={1218}
            height={1292}
            priority
            className="block h-auto w-full"
          />
          <AbilityCard />
        </div>
      </div>
    </section>
  )
}
