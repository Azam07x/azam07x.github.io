import Link from 'next/link'
import { fields } from '@/lib/portfolio'

export function Doors() {
  return (
    <section id="work" className="overflow-hidden bg-secondary pt-20 text-secondary-foreground transition-colors md:pt-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 md:px-8 xl:px-0">
        <h2 className="text-4xl leading-tight font-semibold text-balance md:text-6xl">Five fields, one door each</h2>
        <p className="text-lg text-muted-foreground">Open one to see the projects, skills and resume for that field.</p>
      </div>
      <ul className="mx-auto flex max-w-6xl snap-x scroll-px-5 gap-5 overflow-x-auto px-5 pt-12 md:scroll-px-8 md:px-8 lg:grid lg:grid-cols-5 lg:overflow-visible xl:px-0">
        {fields.map((field) => (
          <li key={field.slug} className="w-52 shrink-0 snap-start lg:w-auto">
            <Link
              href={`/work/${field.slug}`}
              aria-label={`Open ${field.title}`}
              className="door block rounded-t-full bg-card px-2.5 pt-2.5 shadow-lg"
            >
              <span className="relative block aspect-[1/2.15] rounded-t-full bg-ink">
                <span className="absolute inset-0 flex flex-col items-end justify-center gap-1 pr-4 text-right text-sm text-ink-foreground">
                  <span className="font-heading text-xl font-semibold">Come in</span>
                  <span className="text-ink-muted">
                    {field.projects.length > 0
                      ? `${field.projects.length} ${field.projects.length === 1 ? 'project' : 'projects'}`
                      : 'Labs in progress'}
                  </span>
                </span>
                <span className="door-leaf absolute inset-0 rounded-t-full" style={{ backgroundColor: field.door }}>
                  <span className="absolute inset-x-5 top-[32%] flex min-h-14 items-center justify-center rounded-sm bg-card px-2 text-center leading-tight font-semibold text-card-foreground shadow-md">
                    {field.plate}
                  </span>
                  <span className="absolute top-[62%] right-3 h-2 w-10 rounded-full bg-secondary shadow-md" />
                  <span className="absolute top-[calc(62%-0.25rem)] right-2 size-4 rounded-full bg-card shadow-md" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="h-6 border-t-4 border-card bg-background transition-colors" />
    </section>
  )
}
