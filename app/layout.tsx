import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
})

const title = 'Jose Najar, Full Stack Developer and Scrum Master'
const description =
  'Jose Humberto Najar is a computer science and systems engineer from Guatemala. He builds web applications and AI agents, leads agile teams, and has represented Guatemala in technology and innovation abroad.'

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio-five-iota-6vqb6urhla.vercel.app'),
  title,
  description,
  openGraph: { title, description, type: 'profile', images: '/foto.jpg' },
}

// Structured data: what search engines and AI assistants read first.
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Jose Humberto Najar',
  alternateName: ['Jose Najar', 'Humberto Venavente'],
  jobTitle: ['Full Stack Developer', 'Scrum Master'],
  description,
  nationality: 'Guatemala',
  worksFor: { '@type': 'Organization', name: 'Atom' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad del Istmo' },
  award: [
    'First place, Atom DevDay 2026',
    'Second place, ILAN Innovation Awards 2025',
    'Academic distinction, Universidad del Istmo, 2026',
  ],
  sameAs: [
    'https://www.linkedin.com/in/humberto-venavente-09873624a/',
    'https://github.com/humbertovenavente',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
      </body>
    </html>
  )
}
