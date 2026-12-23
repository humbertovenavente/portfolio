'use client'

import Image from 'next/image'
import { IconType } from 'react-icons'
import { FaBox, FaDatabase, FaJava, FaLayerGroup } from 'react-icons/fa'
import {
  SiAmazonaws, SiAngular, SiC, SiCplusplus, SiCsharp, SiDotnet, SiDrone, SiExpress, SiFastapi,
  SiFirebase, SiFlutter, SiGit, SiGooglecloud, SiGrafana, SiHaskell, SiJavascript, SiJenkins,
  SiKotlin, SiMicrosoft, SiMicrosoftazure, SiMicrosoftsqlserver, SiMongodb, SiMysql, SiNextdotjs,
  SiNodedotjs, SiOracle, SiPhp, SiPostgresql, SiPostman, SiPrometheus, SiPython, SiReact,
  SiSonarqube, SiVtex, SiVuedotjs,
} from 'react-icons/si'
import { useLanguage } from '@/context/LanguageContext'

const stack: { key: string; items: [string, IconType][] }[] = [
  {
    key: 'languages',
    items: [['Python', SiPython], ['JavaScript', SiJavascript], ['Java', FaJava], ['C', SiC], ['C++', SiCplusplus], ['C#', SiCsharp], ['PHP', SiPhp], ['Haskell', SiHaskell]],
  },
  {
    key: 'frameworks',
    items: [['Angular', SiAngular], ['React', SiReact], ['Next.js', SiNextdotjs], ['Vue', SiVuedotjs], ['Node.js', SiNodedotjs], ['Express', SiExpress], ['.NET', SiDotnet], ['Blazor', FaLayerGroup], ['FastAPI', SiFastapi]],
  },
  { key: 'mobile', items: [['Flutter', SiFlutter], ['Kotlin', SiKotlin]] },
  {
    key: 'databases',
    items: [['PostgreSQL', SiPostgresql], ['MongoDB', SiMongodb], ['MySQL', SiMysql], ['Oracle', SiOracle], ['SQL Server', SiMicrosoftsqlserver], ['Firebase', SiFirebase]],
  },
  {
    key: 'cloud',
    items: [['Google Cloud', SiGooglecloud], ['AWS', SiAmazonaws], ['Azure', SiMicrosoftazure]],
  },
  {
    key: 'devops',
    items: [['Git', SiGit], ['Jenkins', SiJenkins], ['SonarQube', SiSonarqube], ['Drone', SiDrone], ['Prometheus', SiPrometheus], ['Grafana', SiGrafana], ['Postman', SiPostman]],
  },
  {
    key: 'lowcode',
    items: [['Power Apps', SiMicrosoft], ['Oracle APEX', FaDatabase], ['Odoo', FaBox], ['VTEX', SiVtex]],
  },
]

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <h2 className="display text-[clamp(1.875rem,9.5vw,2.25rem)] sm:text-6xl">{t('about.title')}</h2>
            <p className="mt-7 max-w-[60ch] text-xl leading-relaxed">{t('about.description')}</p>
            <h3 className="mt-10 text-xl font-bold text-jade">{t('about.education')}</h3>
            <p className="mt-2 text-lg font-semibold">{t('about.degree')}</p>
            <p className="text-moss">{t('about.school')}</p>
          </div>
          <figure>
            <Image
              src="/scrum-gathering.png"
              alt={t('about.badgeAlt')}
              width={575}
              height={656}
              className="w-full max-w-sm rounded-lg lg:max-w-none"
            />
            <figcaption className="mt-3 text-[15px] text-moss">{t('about.badgeCaption')}</figcaption>
          </figure>
        </div>

        <h3 className="mt-20 text-2xl font-bold sm:text-3xl">{t('about.technologies')}</h3>
        <dl className="mt-8 space-y-7">
          {stack.map((group) => (
            <div key={group.key} className="grid gap-3 lg:grid-cols-[15rem_1fr]">
              <dt className="font-bold text-jade">{t(`tech.${group.key}`)}</dt>
              <dd className="flex flex-wrap gap-x-7 gap-y-3">
                {group.items.map(([name, Icon]) => (
                  <span key={name} className="flex items-center gap-2.5 text-lg">
                    <Icon aria-hidden className="text-xl text-moss" />
                    {name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
