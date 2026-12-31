import { ArrowUpRight } from 'lucide-react'
import { PaperFeature } from '@/components/paper-feature'
import { certificates } from '@/lib/portfolio'

export function Certificates() {
  return (
    <section id="certificates" className="mx-auto flex max-w-6xl flex-col gap-12 px-5 pb-20 md:px-8 md:pb-28 xl:px-0">
      <h2 className="text-4xl leading-tight font-semibold text-balance md:text-5xl">Certificates and research</h2>
      <ul className="border-t">
        {certificates.map((certificate) => (
          <li key={certificate.name} className="border-b">
            <a
              href={certificate.link}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 py-5 hover:text-accent"
            >
              <span className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="w-28 text-muted-foreground">{certificate.issuer}</span>
                <span className="text-xl font-semibold md:text-2xl">{certificate.name}</span>
              </span>
              <span className="sr-only">View credential on Coursera</span>
              <ArrowUpRight
                className="size-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
      <PaperFeature />
    </section>
  )
}
