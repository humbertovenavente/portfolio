'use client'

import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'

// Positions come from the same projection used to draw map-guatemala.svg.
const places = [
  { key: 'guatemala', left: '26.85%', top: '60.53%', label: 'right-full top-0 mr-1.5 -mt-0.5 sm:-mt-1.5' },
  { key: 'california', left: '12.56%', top: '34.67%', label: 'left-0 top-full mt-1', href: '#consulting' },
  { key: 'panama', left: '32.27%', top: '66.57%', label: 'left-full top-0 ml-1', href: '#panama' },
  { key: 'israel', left: '88.57%', top: '40.30%', label: 'right-0 top-full mt-1', href: '#israel' },
]

export default function Abroad() {
  const { t } = useLanguage()

  return (
    <section id="abroad" className="bg-jade-deep py-20 text-white sm:py-28">
      <div className="wrap">
        <h2 className="display text-[clamp(1.875rem,9.5vw,2.25rem)] leading-[1.02] sm:text-6xl">{t('abroad.title')}</h2>
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-jade-pale">{t('abroad.description')}</p>

        <div className="relative mt-10">
          <Image src="/map-guatemala.svg" alt={t('abroad.mapAlt')} width={1200} height={560} unoptimized className="w-full" />
          {places.map((place) => {
            const Tag = place.href ? 'a' : 'span'
            return (
              <Tag
                key={place.key}
                href={place.href}
                className="absolute -ml-2 -mt-2 block h-4 w-4"
                style={{ left: place.left, top: place.top }}
              >
                <span
                  className={`block h-full w-full rounded-full border-[3px] border-white ${place.href ? 'bg-huipil' : 'bg-jade'}`}
                />
                <span
                  className={`absolute whitespace-nowrap text-sm font-bold sm:text-lg ${place.label} ${
                    place.href ? 'underline decoration-2 underline-offset-4' : ''
                  }`}
                >
                  {t(`abroad.${place.key}`)}
                </span>
              </Tag>
            )
          })}
        </div>

        <article id="israel" className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          <Image
            src="/ilan-israel-1.jpg"
            alt={t('israel.photoAlt')}
            width={1152}
            height={1536}
            sizes="(min-width: 1024px) 440px, 100vw"
            className="h-full max-h-[680px] w-full rounded-lg object-cover object-bottom"
          />
          <div className="flex flex-col justify-between gap-10">
            <div>
              <h3 className="text-3xl font-bold sm:text-4xl">{t('israel.title')}</h3>
              <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-jade-pale">{t('israel.p1')}</p>
              <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-jade-pale">{t('israel.p2')}</p>
            </div>
            <Image
              src="/ilan-israel-2.jpg"
              alt={t('israel.groupAlt')}
              width={1060}
              height={562}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="w-full rounded-lg"
            />
          </div>
        </article>

        <article id="panama" className="mt-20">
          <h3 className="text-3xl font-bold sm:text-4xl">{t('panama.title')}</h3>
          <p className="mt-5 max-w-[66ch] text-lg leading-relaxed text-jade-pale">{t('panama.desc')}</p>
          {/* Column ratio matches the photo widths, so both end up the same height */}
          <div className="mt-8 grid grid-cols-[690fr_388fr] gap-3 sm:gap-5">
            <Image src="/panama-team.jpg" alt={t('panama.teamAlt')} width={690} height={450} className="w-full rounded-lg" />
            <Image src="/panama-flag.jpg" alt={t('panama.flagAlt')} width={388} height={450} className="w-full rounded-lg" />
          </div>
        </article>

        <article id="consulting" className="mt-20 grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-14">
          <div>
            <h3 className="text-3xl font-bold sm:text-4xl">{t('consulting.title')}</h3>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-jade-pale">{t('consulting.desc')}</p>
          </div>
          <Image src="/consulting.jpg" alt={t('consulting.alt')} width={1096} height={504} className="w-full rounded-lg" />
        </article>
      </div>
    </section>
  )
}
