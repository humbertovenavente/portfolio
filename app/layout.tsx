import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
})

const title = 'Jose Najar, Full Stack Developer for AI Agents and Cloud'
const description =
  'Systems engineer and full stack developer in Guatemala. Builds AI integrations, AI models and cloud applications, and leads agile teams as a certified Scrum Master. Remote in English and Spanish.'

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
  knowsAbout: ['AI agents', 'Full stack development', 'Google Cloud', 'AWS', 'Angular', 'React', 'Node.js', 'Python', 'Scrum'],
  knowsLanguage: ['en', 'es'],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad del Istmo' },
  award: [
    'First place, Atom DevDay 2026',
    'One of the winners in technology innovation, ILAN Awards 2025',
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
