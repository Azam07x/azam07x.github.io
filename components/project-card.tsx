import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import type { Project } from '@/lib/portfolio'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="grid items-center gap-8 rounded-2xl bg-card p-5 text-card-foreground md:p-10 lg:grid-cols-[1fr_1.35fr]">
      <div className="flex flex-col items-start gap-4">
        <div>
          <h3 className="text-3xl leading-tight font-semibold text-balance md:text-4xl">{project.name}</h3>
          <p className="pt-1 text-muted-foreground">{project.kind}</p>
        </div>
        <p className="leading-relaxed text-pretty">{project.description}</p>
        <p className="text-muted-foreground">{project.tags.join(', ')}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-medium text-primary-foreground"
            >
              Open live site
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="flex h-11 items-center gap-2 rounded-full border border-input px-5 font-medium hover:bg-background"
          >
            View code
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        className="order-first h-auto w-full rounded-xl border-4 border-ink lg:order-none"
      />
    </article>
  )
}
