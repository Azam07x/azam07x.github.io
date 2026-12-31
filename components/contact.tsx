import { ContactForm } from '@/components/contact-form'
import { profile } from '@/lib/portfolio'

export function Contact() {
  return (
    <section id="contact" className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2 xl:px-0">
        <div className="flex flex-col items-start gap-6">
          <h2 className="text-5xl leading-none font-semibold text-balance md:text-7xl">
            Have a role open?
            <span className="block pt-2 text-ink-muted">{"Let's talk."}</span>
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-pretty text-ink-muted">
            I am looking for network engineer, NOC, IT support and junior cybersecurity roles, and I am open to web,
            software and AI/ML work too. Ready to relocate.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="py-2 text-lg font-medium break-all underline underline-offset-4 focus-visible:outline-ink-foreground"
          >
            {profile.email}
          </a>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
