import { ArrowUpRight } from 'lucide-react'
import { paper } from '@/lib/portfolio'

export function PaperFeature() {
  return (
    <article className="grid gap-8 rounded-2xl bg-card p-6 text-card-foreground md:grid-cols-[1.2fr_1fr] md:p-10">
      <div className="flex flex-col gap-4">
        <h3 className="text-2xl leading-tight font-semibold text-balance md:text-4xl">{paper.title}</h3>
        <p className="text-muted-foreground">{paper.authors}</p>
      </div>
      <div className="flex flex-col items-start gap-4 leading-relaxed">
        <p>{paper.summary}</p>
        <p className="text-muted-foreground">{paper.status}</p>
        <a
          href={paper.link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 py-2 font-medium underline underline-offset-4"
        >
          Read the paper on GitHub
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
