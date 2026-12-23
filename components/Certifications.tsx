'use client'

import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'

const certifications = [
  {
    title: 'Inmersión en el Ecosistema de Innovación de Israel',
    issuer: 'ILAN Israel Innovation Network',
    year: 2026,
    image: '/ilan-logo.png',
    alt: 'ILAN Israel Innovation Network', // the logo, not a scan of the certificate
  },
  { title: 'Professional Scrum Master I (PSM I)', issuer: 'Scrum.org', year: 2026, image: '/certificate-psm1.png' },
  { title: 'PMI Authorized PMP Exam Prep', issuer: 'Project Management Institute', year: 2025, image: '/certificate-pmi.png' },
  { title: 'Odoo for programmers', issuer: 'Udemy', year: 2025, image: '/certificate-odoo.jpg' },
  { title: 'Managing virtual project teams', issuer: 'The Open University', year: 2025, image: '/certificate-openuniversity.jpg' },
]

export default function Certifications() {
  const { t } = useLanguage()

  return (
    <section id="certifications" className="wrap py-20 sm:py-28">
      <h2 className="display text-[clamp(1.875rem,9.5vw,2.25rem)] sm:text-6xl">{t('cert.title')}</h2>
      <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
        {certifications.map((cert) => (
          <li key={cert.title}>
            <a href={cert.image} target="_blank" rel="noopener noreferrer" className="group block">
              <span className="relative block h-48">
                <Image
                  src={cert.image}
                  alt={cert.alt ?? t('cert.open')}
                  fill
                  sizes="(min-width: 1024px) 210px, 50vw"
                  className="object-contain object-left-bottom"
                />
              </span>
              <span className="mt-4 block text-lg font-bold leading-snug decoration-jade decoration-2 underline-offset-4 group-hover:underline">
                {cert.title}
              </span>
            </a>
            <p className="mt-1 text-moss">
              {cert.issuer}, {cert.year}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
