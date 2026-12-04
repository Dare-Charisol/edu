import type { Metadata, Viewport } from 'next'
import './globals.css'
import { artist } from '@/content/portfolio'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { RevealProvider } from '@/components/reveal-provider'
import { RouteTransition } from '@/components/route-transition'

export const metadata: Metadata = {
  title: { default: 'AFTERFORM® — Independent 3D Artist', template: '%s — AFTERFORM®' },
  description: 'An independent 3D artist and digital designer exploring form, feeling and the in-between.',
  applicationName: 'AFTERFORM®',
  openGraph: {
    title: 'AFTERFORM® — Independent 3D Artist',
    description: 'Objects, images and worlds from somewhere just beyond the ordinary.',
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#10110f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: artist.name,
    jobTitle: artist.title,
    email: `mailto:${artist.email}`,
  }

  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <RevealProvider>
          <RouteTransition>{children}</RouteTransition>
        </RevealProvider>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  )
}
