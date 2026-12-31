import Link from 'next/link'
import { fields, profile } from '@/lib/portfolio'

const linkClass = 'w-fit py-1.5 hover:underline underline-offset-4 focus-visible:outline-ink-foreground'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 border-t border-ink-muted/25 px-5 py-14 md:grid-cols-3 md:px-8 xl:px-0">
        <nav aria-label="Fields" className="flex flex-col">
          <h2 className="pb-2 font-sans text-sm tracking-normal text-ink-muted">Work</h2>
          {fields.map((field) => (
            <Link key={field.slug} href={`/work/${field.slug}`} className={linkClass}>
              {field.title}
            </Link>
          ))}
        </nav>
        <nav aria-label="Profiles" className="flex flex-col">
          <h2 className="pb-2 font-sans text-sm tracking-normal text-ink-muted">Find me</h2>
          <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className={linkClass}>
            Email
          </a>
          <a href={profile.resume} download className={linkClass}>
            Resume (PDF)
          </a>
        </nav>
        <div className="flex flex-col gap-2 leading-relaxed">
          <h2 className="font-sans text-sm tracking-normal text-ink-muted">Open to work in</h2>
          <p>{profile.locations.join(', ')}</p>
        </div>
        <p className="text-sm text-ink-muted md:col-span-3">© 2026 {profile.name}</p>
      </div>
    </footer>
  )
}
