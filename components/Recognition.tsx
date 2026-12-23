'use client'

import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'

const awards: { key: string; image: string; width: number; height: number; href?: string }[] = [
  {
    key: 'atomAward',
    image: '/atom-devday.png',
    width: 624,
    height: 630,
    href: 'https://www.linkedin.com/posts/universidad-del-istmo_tecnolog%C3%ADa-inteligenciaartificial-innovaci%C3%B3n-activity-7435392549550313472-5r3U',
  },
  {
    key: 'ilanAward',
    image: '/certificate-ilan.png',
    width: 576,
    height: 742,
    href: 'https://www.linkedin.com/pulse/celebramos-la-innovaci%C3%B3n-universitaria-en-guatemala-un-ecosistema-pm5ec/',
  },
  { key: 'unisAward', image: '/universidad-del-istmo.jpg', width: 640, height: 640 },
]

export default function Recognition() {
  const { t } = useLanguage()

  return (
    <section id="recognition" className="wrap py-20 sm:py-28">
      <h2 className="display text-[clamp(1.875rem,9.5vw,2.25rem)] sm:text-6xl">{t('awards.title')}</h2>
      <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {awards.map((award) => (
          <article key={award.key}>
            <Image
              src={award.image}
              alt={t(`${award.key}.alt`)}
              width={award.width}
              height={award.height}
              className="h-72 w-auto rounded-lg"
            />
            <h3 className="mt-6 text-2xl font-bold leading-tight">{t(`${award.key}.title`)}</h3>
            <p className="mt-3 max-w-[58ch] leading-relaxed">{t(`${award.key}.desc`)}</p>
            {award.href && (
              <a
                href={award.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link mt-4 inline-block decoration-jade hover:text-jade"
              >
                {t(`${award.key}.link`)}
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
