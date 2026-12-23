'use client'

import Image from 'next/image'
import { FaChevronDown } from 'react-icons/fa'
import { useLanguage, Lang } from '@/context/LanguageContext'

type YearMonth = [year: number, month: number]

interface Job {
  key: string
  company: string
  logo: string
  start: YearMonth
  end?: YearMonth // omitted while the job is current
}

const employment: Job[] = [
  { key: 'atom', company: 'Atom', logo: '/atom.png', start: [2026, 3] },
  { key: 'besteco', company: 'Best Eco Design', logo: '/bestecodesign.jpeg', start: [2025, 4], end: [2026, 12] },
  { key: 'apparel', company: 'Apparel Links', logo: '/apparellinks.png', start: [2025, 11], end: [2026, 3] },
  { key: 'imagen', company: 'Imagen y Color', logo: '/imagen-y-color.jpg', start: [2024, 9], end: [2025, 9] },
]

const internships: Job[] = [
  { key: 'bantrab', company: 'BANTRAB', logo: '/bantrab.jpg', start: [2025, 5], end: [2025, 8] },
  { key: 'myapp', company: 'MyAppSoftware', logo: '/myappsoftware.jpg', start: [2024, 5], end: [2024, 8] },
  { key: 'byte', company: 'BYTE', logo: '/byte.jpg', start: [2023, 6], end: [2023, 7] },
  { key: 'viscosity', company: 'Viscosity North America', logo: '/viscocity.jpg', start: [2022, 6], end: [2022, 7] },
]

const MONTHS: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
}

function Row({ job }: { job: Job }) {
  const { lang, t } = useLanguage()
  const format = ([year, month]: YearMonth) => `${MONTHS[lang][month - 1]} ${year}`

  return (
    <details open={!job.end} className="group border-b border-ink/15">
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-md py-5">
        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded bg-white">
          <Image src={job.logo} alt="" fill sizes="48px" className="object-contain p-1" />
        </span>
        <span className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <span className="block">
            <span className="block text-lg font-bold leading-tight">{job.company}</span>
            <span className="block text-[15px] leading-snug text-moss">{t(`exp.${job.key}.title`)}</span>
          </span>
          <span className="mt-1 block shrink-0 text-[15px] font-medium tabular-nums text-moss sm:mt-0">
            {format(job.start)} {t('exp.to')} {job.end ? format(job.end) : t('exp.present')}
          </span>
        </span>
        <FaChevronDown
          aria-hidden
          className="shrink-0 text-sm text-jade transition-transform group-open:rotate-180"
        />
      </summary>
      <p className="max-w-[68ch] pb-6 leading-relaxed sm:pl-16">{t(`exp.${job.key}.desc`)}</p>
    </details>
  )
}

export default function Experience() {
  const { t } = useLanguage()

  return (
    <section id="experience" className="wrap py-20 sm:py-28">
      <h2 className="display text-[clamp(1.875rem,9.5vw,2.25rem)] sm:text-6xl">{t('exp.title')}</h2>
      <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-moss">{t('exp.description')}</p>

      <h3 className="mt-12 text-xl font-bold text-jade">{t('exp.employment')}</h3>
      {employment.map((job) => (
        <Row key={job.key} job={job} />
      ))}
      <h3 className="mt-10 text-xl font-bold text-jade">{t('exp.internships')}</h3>
      {internships.map((job) => (
        <Row key={job.key} job={job} />
      ))}
    </section>
  )
}
