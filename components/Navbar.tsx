'use client'

import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { useLanguage } from '@/context/LanguageContext'

const sections = ['projects', 'experience', 'abroad', 'recognition', 'about', 'certifications', 'contact']

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { lang, toggleLang, t } = useLanguage()

  const links = (className: string) =>
    sections.map((id) => (
      <a key={id} href={`#${id}`} onClick={() => setIsOpen(false)} className={className}>
        {t(`nav.${id}`)}
      </a>
    ))

  return (
    <header className="sticky top-0 z-50 bg-mist/95 backdrop-blur">
      <nav className="wrap flex h-16 items-center justify-between">
        <a href="#home" className="display text-lg">
          Jose Najar
        </a>
        <div className="flex items-center gap-6">
          <div className="hidden gap-5 lg:flex">
            {links('text-[15px] font-medium text-moss transition-colors hover:text-ink')}
          </div>
          <button
            onClick={toggleLang}
            lang={lang === 'en' ? 'es' : 'en'}
            className="h-11 text-[15px] font-semibold text-jade hover:text-ink"
          >
            {lang === 'en' ? 'Español' : 'English'}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={t(isOpen ? 'nav.close' : 'nav.open')}
            className="-mr-3 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </nav>
      {isOpen && (
        <div id="mobile-menu" className="wrap flex flex-col pb-4 lg:hidden">
          {links('py-3 text-xl font-semibold')}
        </div>
      )}
    </header>
  )
}
