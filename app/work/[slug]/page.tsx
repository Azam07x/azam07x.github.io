import { ArrowLeft, ArrowRight, Download } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PaperFeature } from '@/components/paper-feature'
import { ProjectCard } from '@/components/project-card'
import { fields } from '@/lib/portfolio'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return fields.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const field = fields.find((item) => item.slug === slug)
  return field ? { title: field.title, description: field.intro } : {}
}

export default async function FieldPage({ params }: Props) {
  const { slug } = await params
  const index = fields.findIndex((item) => item.slug === slug)
  if (index === -1) notFound()

  const field = fields[index]
  const next = fields[(index + 1) % fields.length]

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-20 px-5 pt-8 pb-20 md:px-8 md:pb-28 xl:px-0">
      <header className="flex flex-col items-start gap-6">
        <Link href="/#work" className="flex h-11 items-center gap-2 pr-3 font-medium hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to the doors
        </Link>
        <h1 className="text-5xl leading-none font-semibold text-balance md:text-8xl">{field.title}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">{field.intro}</p>
        <a
          href={field.resume}
          download
          className="flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground"
        >
          <Download className="size-4" aria-hidden="true" />
          Download {field.title} resume
        </a>
      </header>

      {field.projects.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="text-3xl font-semibold md:text-4xl">Projects</h2>
          {field.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </section>
      )}

      {field.showPaper && (
        <section className="flex flex-col gap-6">
          <h2 className="text-3xl font-semibold md:text-4xl">Research</h2>
          <PaperFeature />
        </section>
      )}

      <section className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl font-semibold md:text-4xl">Skills</h2>
        <dl className="flex flex-col gap-6 text-lg leading-relaxed">
          {field.skills.map((group) => (
            <div key={group.label}>
              <dt className="text-base text-muted-foreground">{group.label}</dt>
              <dd className="font-medium">{group.items.join(', ')}</dd>
            </div>
          ))}
          <div>
            <dt className="text-base text-accent">Learning now</dt>
            <dd className="font-medium">{field.learning.join(', ')}</dd>
          </div>
        </dl>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl font-semibold md:text-4xl">In progress</h2>
        <ul className="border-t">
          {field.labs.map((lab) => (
            <li key={lab.name} className="flex flex-col gap-1 border-b py-5 leading-relaxed">
              <h3 className="text-xl font-semibold">{lab.name}</h3>
              <p className="text-muted-foreground">{lab.tools}</p>
              <p>{lab.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-6 border-t pt-8">
        <span>
          <span className="block text-muted-foreground">Next door</span>
          <span className="block font-heading text-3xl font-semibold tracking-tight md:text-5xl">{next.title}</span>
        </span>
        <ArrowRight className="size-8 shrink-0 transition-transform group-hover:translate-x-2" aria-hidden="true" />
      </Link>
    </div>
  )
}
