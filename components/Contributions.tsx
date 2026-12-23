'use client'

import { FaGithub } from 'react-icons/fa'
import { useLanguage } from '@/context/LanguageContext'

// Snapshot of the GitHub calendar on 2026-12-23. One group per week, Sunday first, activity level 0 to 4.
const WEEKS =
  '1100000 0000000 0001110 1111110 0111111 0111110 0111110 0121111 0221111 1112111 4123132 1121034 2000031 1442100 2310000 0231111 0131010 3211110 0000122 0111102 1133110 0111100 0001100 0111000 0200100 2001112 1101110 1011101 0100010 0100000 0000000 0000000 0000010 0100000 0100231 2213210 1111322 0111110 0212220 0144000 0000000 0000000 0000000 0000000 0000000 0000000 0000000 0000000 0000000 0130000 0000000 0032111 1111'.split(' ')
const LEVELS = ['#E3EBE8', '#A9D6C5', '#4FA98D', '#0B6B57', '#12302B']
const MONTHS: [week: number, month: number][] = [
  [2, 1], [6, 2], [10, 3], [15, 4], [19, 5], [24, 6], [28, 7], [32, 8], [37, 9], [41, 10], [45, 11], [50, 12],
]
const STEP = 14

export default function Contributions() {
  const { lang, t } = useLanguage()
  const monthName = (month: number) => new Date(2026, month - 1, 1).toLocaleString(lang, { month: 'short' })

  return (
    <section id="github" className="bg-white py-14 sm:py-16">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_2.6fr] lg:items-center lg:gap-12">
        <div>
          <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
            <span className="display block text-5xl text-jade sm:text-6xl">2,750</span>
            <span className="mt-2 block">{t('github.title')}</span>
          </h2>
          <a
            href="https://github.com/humbertovenavente"
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-4 inline-flex items-center gap-2.5 decoration-jade hover:text-jade"
          >
            <FaGithub aria-hidden className="text-xl" />
            {t('github.link')}
          </a>
        </div>
        <div>
          <svg viewBox={`0 0 ${WEEKS.length * STEP} ${7 * STEP + 18}`} role="img" aria-label={t('github.alt')} className="w-full">
            {MONTHS.map(([week, month]) => (
              <text key={month} x={week * STEP} y={11} className="hidden fill-moss text-[11px] font-medium sm:block">
                {monthName(month)}
              </text>
            ))}
            {WEEKS.flatMap((week, x) =>
              week.split('').map((level, y) => (
                <rect
                  key={`${x}-${y}`}
                  x={x * STEP}
                  y={y * STEP + 18}
                  width={11}
                  height={11}
                  rx={2}
                  fill={LEVELS[Number(level)]}
                />
              )),
            )}
          </svg>
          <p className="mt-3 flex items-center justify-end gap-1.5 text-sm text-moss" aria-hidden>
            <span className="mr-1">{t('github.less')}</span>
            {LEVELS.map((color) => (
              <span key={color} className="h-3 w-3 rounded-sm" style={{ background: color }} />
            ))}
            <span className="ml-1">{t('github.more')}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
