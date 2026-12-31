import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Figtree } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import './globals.css'

const _bricolage = Bricolage_Grotesque({ subsets: ['latin'] })
const _figtree = Figtree({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Mohd Azam Ansari | Networking, Security and Web',
    template: '%s | Mohd Azam Ansari',
  },
  description:
    'Portfolio of Mohd Azam Ansari, an MCA student at Integral University, Lucknow, working towards network engineering with projects in security, web and software development.',
}

export const viewport: Viewport = {
  themeColor: '#e6e8ec',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-ink-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
