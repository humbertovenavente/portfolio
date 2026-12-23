'use client'

import Image from 'next/image'
import { FaDownload } from 'react-icons/fa'
import { useLanguage } from '@/context/LanguageContext'

// Strongest proof first: most visitors never scroll far past this screen.
const highlights = [
  { key: 'devday', href: '#recognition' },
  { key: 'israel', href: '#abroad' },
  { key: 'remote', href: '#experience' },
  { key: 'distinction', href: '#recognition' },
]

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="overflow-hidden">
      <div className="wrap grid items-end gap-6 pt-10 lg:grid-cols-[1.15fr_1fr] lg:pt-4">
        <div className="lg:self-center lg:py-8">
          <h1 className="display text-[clamp(2.75rem,14vw,3.5rem)] sm:text-[clamp(3.5rem,11vw,6.5rem)] leading-[0.88]">
            Jose <br className="hidden sm:block" />
            Najar
          </h1>
          <p className="mt-5 max-w-[24ch] text-2xl font-semibold leading-snug text-jade sm:text-3xl">
            {t('hero.role')}
          </p>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-moss">{t('hero.intro')}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="/cv.pdf"
              download="CV_Jose_Humberto_Najar.pdf"
              className="flex items-center gap-3 rounded-md bg-jade px-6 py-4 font-semibold text-white transition-colors hover:bg-ink"
            >
              <FaDownload aria-hidden />
              {t('hero.downloadCV')}
            </a>
            <a href="#contact" className="link decoration-jade hover:text-jade">
              {t('hero.contact')}
            </a>
          </div>
        </div>
        <Image
          src="/foto.jpg"
          alt="Jose Najar"
          width={600}
          height={600}
          priority
          className="mx-auto w-full max-w-[240px] sm:max-w-[420px] lg:max-w-[500px] mix-blend-darken"
        />
      </div>
      <div className="bg-jade text-white">
        <ul className="wrap grid gap-x-8 py-3 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ key, href }) => (
            <li key={key}>
              <a href={href} className="block py-2.5 font-semibold leading-snug underline-offset-4 hover:underline focus-visible:outline-white">
                {t(`hero.${key}`)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
