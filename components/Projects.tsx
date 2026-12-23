'use client'

import { useState } from 'react'
import Image from 'next/image'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { useLanguage } from '@/context/LanguageContext'

interface Project {
  key: string
  technologies: string[]
  links: { label: 'visit' | 'document' | 'presentation' | 'video'; href: string }[]
  images: string[]
  demoLogin?: { user: string; password: string } // public demo with sample data only
  logo?: { src: string; background: string } // stands in when there are no screenshots
}

const projects: Project[] = [
  {
    key: 'atom',
    technologies: ['Angular 21', 'Analog.js', 'Gemini 2.5 Flash', 'MongoDB Atlas Vector Search', '@foblex/flow', 'Tailwind CSS', 'Vercel'],
    links: [{ label: 'visit', href: 'https://atom-one-phi.vercel.app/' }],
    images: ['/atom-builder-1.png'],
  },
  {
    key: 'kore',
    technologies: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis'],
    links: [{ label: 'visit', href: 'https://kore-ashen.vercel.app/auth' }],
    images: ['/kore-1.png', '/kore-2.png', '/kore-3.png', '/kore-4.png'],
    demoLogin: { user: 'admin', password: 'admin' },
  },
  {
    key: 'fashion',
    technologies: ['Python', 'TensorFlow', 'scikit-learn', 'OpenCV', 'Flask', 'Docker', 'Google Cloud Storage'],
    links: [
      { label: 'document', href: 'https://drive.google.com/file/d/16ZdpfNuGyr1xAyzQmNj5YQ2dCB_5xyOZ/view?usp=sharing' },
      { label: 'presentation', href: 'https://gamma.app/docs/FashionSense-AI-itdvsdth0yme9qq' },
    ],
    images: ['/fashionsense-1.png', '/fashionsense-2.png', '/fashionsense-3.png', '/fashionsense-4.png'],
  },
  {
    key: 'ontask',
    technologies: ['MERN Stack', 'Docker', 'Amazon Web Services'],
    links: [{ label: 'visit', href: 'https://ontasktech.com/' }],
    images: ['/ontasktech-1.png', '/ontasktech-2.png', '/ontasktech-3.png', '/ontasktech-4.png'],
  },
  {
    key: 'jenkins',
    technologies: ['Jenkins', 'SonarQube'],
    links: [{ label: 'video', href: 'https://www.youtube.com/watch?v=Tl8NPgBh3cA' }],
    images: ['/jenkins-1.png', '/jenkins-2.png'],
  },
  {
    key: 'makeup',
    technologies: ['TypeScript', 'React', 'Next.js', 'PostgreSQL', 'Google Cloud Platform'],
    links: [{ label: 'visit', href: 'http://karlalehnhoffmakeup.com/' }],
    images: ['/makeup-ecommerce-1.png', '/makeup-ecommerce-2.png', '/makeup-ecommerce-3.png', '/makeup-ecommerce-4.png'],
  },
  {
    key: 'odoo',
    technologies: ['Odoo', 'Slack', 'Trello', 'Power BI'],
    links: [{ label: 'video', href: 'https://www.youtube.com/watch?v=uMqZmjazQdk' }],
    images: [],
    logo: { src: '/odoo-logo.jpg', background: '#A3478A' },
  },
]

function Gallery({ images, title, featured }: { images: string[]; title: string; featured: boolean }) {
  const { t } = useLanguage()
  const [current, setCurrent] = useState(0)
  const move = (step: number) => setCurrent((current + step + images.length) % images.length)
  const arrow = 'flex h-11 w-11 items-center justify-center rounded-md text-white transition-colors hover:bg-jade'

  return (
    <div className="relative overflow-hidden rounded-lg bg-white">
      {/* Cropped to fill the frame; the link opens the whole screenshot */}
      <a
        href={images[current]}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[2/1] focus-visible:outline-offset-[-3px]"
      >
        <Image
          src={images[current]}
          alt={`${title}, ${t('proj.screenshot')} ${current + 1}`}
          fill
          sizes={featured ? '(min-width: 1152px) 1088px, 100vw' : '(min-width: 1024px) 530px, 100vw'}
          className="object-cover object-top"
        />
      </a>
      {images.length > 1 && (
        <div className="flex items-center justify-between bg-ink px-1 text-white">
          <button onClick={() => move(-1)} aria-label={`${t('proj.previous')}: ${title}`} className={arrow}>
            <FaChevronLeft aria-hidden />
          </button>
          <span aria-live="polite" className="text-[15px] font-medium tabular-nums">
            {current + 1} {t('proj.of')} {images.length}
          </span>
          <button onClick={() => move(1)} aria-label={`${t('proj.next')}: ${title}`} className={arrow}>
            <FaChevronRight aria-hidden />
          </button>
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { t } = useLanguage()
  const title = t(`proj.${project.key}.title`)
  return (
    <article className={featured ? 'lg:col-span-2' : ''}>
      {project.images.length > 0 && <Gallery images={project.images} title={title} featured={featured} />}
      {project.logo && (
        <div className="flex aspect-[2/1] items-center justify-center rounded-lg" style={{ background: project.logo.background }}>
          <Image src={project.logo.src} alt={`${title}, logo`} width={225} height={225} className="h-4/5 w-auto" />
        </div>
      )}
      <div className={`mt-6 ${featured ? 'grid gap-4 lg:grid-cols-2 lg:gap-10' : 'space-y-4'}`}>
        <h3 className={`font-bold leading-tight ${featured ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>{title}</h3>
        <div>
          <p className="max-w-[62ch] text-lg leading-relaxed">{t(`proj.${project.key}.desc`)}</p>
          <p className="mt-3 max-w-[62ch] leading-relaxed text-moss">
            {t('proj.builtWith')} {project.technologies.join(', ')}.
          </p>
          {project.demoLogin && (
            <p className="mt-3 leading-relaxed">
              {t('proj.demoUser')} <strong>{project.demoLogin.user}</strong>, {t('proj.demoPassword')}{' '}
              <strong>{project.demoLogin.password}</strong>
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t(`proj.${link.label}`)}: ${title}`}
                className="rounded-md bg-jade px-5 py-3 font-semibold text-white transition-colors hover:bg-ink"
              >
                {t(`proj.${link.label}`)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projects" className="bg-jade-pale py-20 sm:py-28">
      <div className="wrap">
        <h2 className="display text-[clamp(1.875rem,9.5vw,2.25rem)] sm:text-6xl">{t('proj.title')}</h2>
        <div className="mt-12 grid gap-x-10 gap-y-20 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.key} project={project} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}
