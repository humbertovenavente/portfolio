'use client'

import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { useLanguage } from '@/context/LanguageContext'

const EMAIL = 'humbertovenavente7@gmail.com'

const links = [
  { label: 'WhatsApp +502 5969 7956', href: 'https://wa.me/50259697956', icon: FaWhatsapp },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/humberto-venavente-09873624a/', icon: FaLinkedin },
  { label: 'GitHub', href: 'https://github.com/humbertovenavente', icon: FaGithub },
]

export default function Contact() {
  const { t } = useLanguage()

  return (
    <footer id="contact" className="bg-jade text-white">
      <div className="wrap py-20 sm:py-28">
        <h2 className="display text-[clamp(1.875rem,9.5vw,2.25rem)] sm:text-6xl">{t('contact.title')}</h2>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed">{t('contact.description')}</p>
        <a
          href={`mailto:${EMAIL}`}
          className="link mt-10 inline-block break-all text-2xl decoration-white/50 hover:decoration-white sm:text-4xl"
        >
          {EMAIL}
        </a>
        <div className="mt-10 flex flex-wrap gap-x-9 gap-y-4">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-lg font-semibold underline-offset-4 hover:underline"
            >
              <Icon aria-hidden className="text-2xl" />
              {label}
            </a>
          ))}
        </div>
        <p className="mt-10">Fraijanes, Guatemala</p>
      </div>
    </footer>
  )
}
