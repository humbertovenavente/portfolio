'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'

// Strongest proof first: most visitors never scroll far past this screen.
const highlights = [
  { key: 'devday', href: '#recognition', image: '/atom-devday-banner.png', position: 'object-top' },
  { key: 'abroad', href: '#abroad', image: '/ilan-israel-2.jpg', position: 'object-[50%_65%]' },
  { key: 'experience', href: '#experience', image: '/panama-team.jpg', position: 'object-[50%_40%]' },
  { key: 'recognition', href: '#recognition', image: '/universidad-del-istmo.jpg', position: 'object-[50%_18%]' },
]

const STEP_MS = 1100 // the whole tour stays under 5 s, so it needs no pause button

export default function Highlights() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const [touring, setTouring] = useState(true)

  // On load, open each panel once and come back to the first.
  useEffect(() => {
    if (!touring || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let step = 0
    const timer = setInterval(() => {
      step += 1
      setActive(step % highlights.length)
      if (step === highlights.length) setTouring(false)
    }, STEP_MS)
    return () => clearInterval(timer)
  }, [touring])

  const open = (index: number) => {
    setTouring(false)
    setActive(index)
  }

  return (
    <ul className="grid grid-cols-2 bg-jade-deep text-white lg:flex">
      {highlights.map(({ key, href, image, position }, index) => {
        const isActive = index === active
        return (
          <li
            key={key}
            className={`min-w-0 transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none lg:basis-0 ${
              isActive ? 'lg:grow-[2]' : 'lg:grow'
            }`}
          >
            <a
              href={href}
              onPointerEnter={() => open(index)}
              onFocus={() => open(index)}
              className="relative flex h-32 items-end overflow-hidden p-4 focus-visible:outline-white focus-visible:outline-offset-[-4px] lg:h-44 lg:p-5"
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 50vw"
                className={`object-cover ${position} transition-transform duration-700 ease-out motion-reduce:transition-none ${
                  isActive ? 'scale-105' : ''
                }`}
              />
              <span
                className={`absolute inset-0 bg-jade-deep transition-opacity duration-500 ${isActive ? 'opacity-10' : 'opacity-60'}`}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
              <span className="relative block w-full">
                <span className="block text-base font-bold leading-tight lg:text-lg xl:text-xl">{t(`hero.${key}`)}</span>
                <span
                  className={`mt-1 hidden whitespace-nowrap text-[15px] text-jade-pale transition-opacity duration-300 lg:block ${
                    isActive ? 'opacity-100 delay-200' : 'opacity-0'
                  }`}
                >
                  {t(`hero.${key}.detail`)}
                </span>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
