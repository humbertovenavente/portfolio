'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export type Lang = 'en' | 'es'

interface LanguageContextType {
  lang: Lang
  toggleLang: () => void
  t: (key: string) => string
}

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  'nav.experience': { en: 'Experience', es: 'Experiencia' },
  'nav.projects': { en: 'Projects', es: 'Proyectos' },
  'nav.abroad': { en: 'Abroad', es: 'En el exterior' },
  'nav.recognition': { en: 'Recognition', es: 'Reconocimientos' },
  'nav.about': { en: 'About', es: 'Sobre mí' },
  'nav.certifications': { en: 'Certifications', es: 'Certificaciones' },
  'nav.contact': { en: 'Contact', es: 'Contacto' },
  'nav.open': { en: 'Open menu', es: 'Abrir menú' },
  'nav.close': { en: 'Close menu', es: 'Cerrar menú' },

  // Hero
  'hero.role': { en: 'Full stack developer for AI agents and cloud applications', es: 'Desarrollador full stack de agentes de IA y aplicaciones en la nube' },
  'hero.intro': {
    en: 'Systems engineer who builds AI integrations and AI models. As a certified Scrum Master, I also lead agile teams. I work remotely for U.S. and local companies, in English and Spanish.',
    es: 'Ingeniero en sistemas que desarrolla integraciones y modelos de IA. Como Scrum Master certificado, también lidero equipos ágiles. Trabajo de forma remota para empresas de EE. UU. y locales, en inglés y español.',
  },
  'hero.devday': { en: 'First place, Atom DevDay 2026', es: 'Primer lugar, Atom DevDay 2026' },
  'hero.abroad': { en: 'Represented Guatemala in other countries', es: 'Representé a Guatemala en otros países' },
  'hero.experience': { en: 'Work experience', es: 'Experiencia laboral' },
  'hero.recognition': { en: 'Recognition', es: 'Reconocimientos' },
  'hero.devday.detail': { en: 'Hackathon with 30 selected developers', es: 'Hackathon con 30 desarrolladores' },
  'hero.abroad.detail': { en: 'Israel, Panama and the United States', es: 'Israel, Panamá y Estados Unidos' },
  'hero.experience.detail': { en: 'Atom, Best Eco Design, Apparel Links', es: 'Atom, Best Eco Design, Apparel Links' },
  'hero.recognition.detail': { en: 'Academic distinction, Universidad del Istmo 2026', es: 'Distinción académica, Universidad del Istmo 2026' },
  'hero.downloadCV': { en: 'Download CV', es: 'Descargar CV' },
  'hero.contact': { en: 'Contact me', es: 'Contáctame' },

  // Experience
  'exp.title': { en: 'Work experience', es: 'Experiencia laboral' },
  'exp.description': {
    en: 'Open any row to read what I did.',
    es: 'Abre cualquier fila para leer qué hice.',
  },
  'exp.employment': { en: 'Employment', es: 'Empleo' },
  'exp.internships': { en: 'Internships', es: 'Pasantías' },
  'exp.to': { en: 'to', es: 'a' },
  'exp.present': { en: 'present', es: 'hoy' },
  'exp.atom.title': { en: 'Full Stack Developer', es: 'Desarrollador Full Stack' },
  'exp.atom.desc': {
    en: 'I implement new integrations for an AI agent builder platform, and develop and deploy features using Angular and Google Cloud Platform. Remote contract, Panama.',
    es: 'Implemento nuevas integraciones para una plataforma de creación de agentes de IA, y desarrollo y despliego funcionalidades con Angular y Google Cloud Platform. Contrato remoto, Panamá.',
  },
  'exp.besteco.title': { en: 'Scrum Master & Full Stack Developer', es: 'Scrum Master y Desarrollador Full Stack' },
  'exp.besteco.desc': {
    en: 'I led software development for a U.S. company using the MERN stack within Scrum. I coordinated a cross-functional team, managing backlog, priorities and delivery timelines, and I developed a native mobile application with Kotlin. Remote contract.',
    es: 'Lideré el desarrollo de software de una empresa de EE. UU. con MERN stack dentro de Scrum. Coordiné un equipo multifuncional, gestioné el backlog, las prioridades y las entregas, y desarrollé una aplicación móvil nativa con Kotlin. Contrato remoto.',
  },
  'exp.apparel.title': { en: 'AI Automation Developer', es: 'Desarrollador de Automatización con IA' },
  'exp.apparel.desc': {
    en: 'I developed and implemented AI-powered software to automate operations of the company and its maquilas, reducing manual processes. I also built internal tools and integrations using C# and .NET Framework.',
    es: 'Desarrollé e implementé software con IA para automatizar operaciones de la empresa y sus maquilas, reduciendo procesos manuales. También construí herramientas internas e integraciones con C# y .NET Framework.',
  },
  'exp.imagen.title': { en: 'Project Manager & Software Developer', es: 'Project Manager y Desarrollador de Software' },
  'exp.imagen.desc': {
    en: "I led the design, architecture and development of the client's official system, from requirements to deployment, with HTML, CSS, JavaScript and PostgreSQL on AWS. I also developed a Flutter mobile application and provided ongoing maintenance.",
    es: 'Lideré el diseño, la arquitectura y el desarrollo del sistema oficial del cliente, desde los requerimientos hasta el despliegue, con HTML, CSS, JavaScript y PostgreSQL en AWS. También desarrollé una aplicación móvil en Flutter y di mantenimiento continuo.',
  },
  'exp.bantrab.title': { en: 'Power Apps Developer Intern', es: 'Pasante de Desarrollo Power Apps' },
  'exp.bantrab.desc': {
    en: 'In the Digital Innovations area, I took part in developing an internal application with Microsoft Power Apps, and contributed to data modeling and integration with SQL Server.',
    es: 'En el área de Innovaciones Digitales participé en el desarrollo de una aplicación interna con Microsoft Power Apps, y contribuí al modelado e integración de datos con SQL Server.',
  },
  'exp.myapp.title': { en: 'Cloud Solutions Intern', es: 'Pasante de Soluciones Cloud' },
  'exp.myapp.desc': {
    en: 'I gained hands-on experience with Amazon Web Services and helped design simple cloud architectures for internal projects.',
    es: 'Obtuve experiencia práctica con Amazon Web Services y ayudé a diseñar arquitecturas sencillas en la nube para proyectos internos.',
  },
  'exp.byte.title': { en: 'Frontend Developer Intern', es: 'Pasante de Desarrollo Frontend' },
  'exp.byte.desc': {
    en: 'I built web interfaces for core application components using Angular Material.',
    es: 'Construí interfaces web para componentes centrales de la aplicación con Angular Material.',
  },
  'exp.viscosity.title': { en: 'Oracle APEX Developer Intern', es: 'Pasante de Desarrollo Oracle APEX' },
  'exp.viscosity.desc': {
    en: 'I contributed to application development using Oracle APEX, improving internal workflows and user interfaces.',
    es: 'Contribuí al desarrollo de aplicaciones con Oracle APEX, mejorando flujos de trabajo internos e interfaces de usuario.',
  },

  // GitHub
  'github.title': { en: 'GitHub contributions in 2026', es: 'contribuciones en GitHub en 2026' },
  'github.link': { en: 'View my GitHub', es: 'Ver mi GitHub' },
  'github.alt': { en: 'Calendar of daily GitHub activity from December 2025 to December 2026', es: 'Calendario de actividad diaria en GitHub de diciembre de 2025 a diciembre de 2026' },
  'github.less': { en: 'Less', es: 'Menos' },
  'github.more': { en: 'More', es: 'Más' },

  // Projects
  'proj.title': { en: 'Projects', es: 'Proyectos' },
  'proj.builtWith': { en: 'Built with', es: 'Construido con' },
  'proj.screenshot': { en: 'screenshot', es: 'captura' },
  'proj.previous': { en: 'Previous screenshot', es: 'Captura anterior' },
  'proj.next': { en: 'Next screenshot', es: 'Captura siguiente' },
  'proj.of': { en: 'of', es: 'de' },
  'proj.visit': { en: 'Visit site', es: 'Visitar sitio' },
  'proj.document': { en: 'Read document', es: 'Leer documento' },
  'proj.presentation': { en: 'View presentation', es: 'Ver presentación' },
  'proj.video': { en: 'Watch video', es: 'Ver video' },
  'proj.atom.title': { en: 'AI agent builder for car dealerships', es: 'Constructor de agentes de IA para concesionarias' },
  'proj.atom.desc': {
    en: 'A platform with a visual flow editor for building and testing multi-agent AI chatbots, with real-time streaming chat and Telegram integration. It won first place at Atom DevDay 2026.',
    es: 'Una plataforma con editor visual de flujos para construir y probar chatbots de IA multiagente, con chat en tiempo real e integración con Telegram. Ganó el primer lugar en Atom DevDay 2026.',
  },
  'proj.ontask.title': { en: 'OnTaskTech', es: 'OnTaskTech' },
  'proj.ontask.desc': {
    en: 'A company-management platform that brings projects, employees, subscriptions, payroll settings and client interactions into one place, with dashboards, user roles and insurer integrations.',
    es: 'Una plataforma de gestión empresarial que reúne proyectos, empleados, suscripciones, nómina e interacciones con clientes en un solo lugar, con dashboards, roles de usuario e integraciones con aseguradoras.',
  },
  'proj.demoUser': { en: 'Demo user:', es: 'Usuario de prueba:' },
  'proj.demoPassword': { en: 'password:', es: 'contraseña:' },
  'proj.kore.title': { en: 'Kore, from files to an AI database', es: 'Kore, de archivos a base de datos con IA' },
  'proj.kore.desc': {
    en: 'An admin platform where you upload an Excel file and AI turns it into a database. Teams work with admin, editor and viewer roles, and a chat answers questions across all their data. The demo uses sample data.',
    es: 'Un administrador donde subes un archivo de Excel y la IA lo convierte en una base de datos. Los equipos trabajan con roles de administrador, editor y lector, y un chat responde preguntas sobre todos sus datos. La demo usa datos de ejemplo.',
  },
  'proj.fashion.title': { en: 'SianKan AI', es: 'SianKan AI' },
  'proj.fashion.desc': {
    en: 'A prototype that analyzes Guatemalan fashion trends. A MobileNetV2 model trained on local fashion processes more than 16,000 images and groups them into 150 trend clusters. Recognized at the ILAN Innovation Awards 2025.',
    es: 'Un prototipo que analiza tendencias de moda guatemalteca. Un modelo MobileNetV2 entrenado con moda local procesa más de 16,000 imágenes y las agrupa en 150 clusters de tendencias. Reconocido en los Premios ILAN 2025.',
  },
  'proj.makeup.title': { en: 'Makeup e-commerce', es: 'E-commerce de maquillaje' },
  'proj.makeup.desc': {
    en: 'An online makeup store with product browsing, a responsive interface, and management of products, users and orders.',
    es: 'Una tienda de maquillaje en línea con catálogo de productos, interfaz responsiva y gestión de productos, usuarios y pedidos.',
  },
  'proj.jenkins.title': { en: 'Continuous integration with Jenkins and SonarQube', es: 'Integración continua con Jenkins y SonarQube' },
  'proj.jenkins.desc': {
    en: 'A pipeline that compiles the code, runs automated tests and checks quality on every change, then validates quality gates before allowing deployment.',
    es: 'Un pipeline que compila el código, ejecuta pruebas automatizadas y revisa la calidad en cada cambio, y valida los quality gates antes de permitir el despliegue.',
  },
  'proj.odoo.title': { en: 'Odoo automations', es: 'Automatizaciones con Odoo' },
  'proj.odoo.desc': {
    en: 'A video where I show how I automated content generation for teams with Odoo, Slack, Trello and Power BI in a single flow.',
    es: 'Un video donde muestro cómo automaticé la generación de contenido para equipos con Odoo, Slack, Trello y Power BI en un solo flujo.',
  },

  // Abroad
  'abroad.title': { en: 'Representing Guatemala', es: 'Representando a Guatemala' },
  'abroad.description': {
    en: 'The countries where I have represented Guatemala through technology and innovation. Select one to read about it.',
    es: 'Los países donde he representado a Guatemala en tecnología e innovación. Elige uno para leer la experiencia.',
  },
  'abroad.mapAlt': { en: 'Map with routes from Guatemala to California, Panama and Israel', es: 'Mapa con rutas de Guatemala a California, Panamá e Israel' },
  'abroad.guatemala': { en: 'Guatemala', es: 'Guatemala' },
  'abroad.california': { en: 'California, USA', es: 'California, EE. UU.' },
  'abroad.panama': { en: 'Panama', es: 'Panamá' },
  'abroad.israel': { en: 'Israel', es: 'Israel' },
  'panama.title': { en: 'Panama, with Atom', es: 'Panamá, con Atom' },
  'panama.desc': {
    en: 'After I won the hackathon, Atom took me to its offices in Panama for two weeks in 2026. I came back with technical knowledge, clarity about what I need to improve, and a real view of what it takes to deliver value as a team, sprint after sprint.',
    es: 'Después de ganar el hackathon, Atom me llevó a sus oficinas en Panamá durante dos semanas en 2026. Volví con conocimiento técnico, claridad sobre mis puntos a mejorar y una visión real de lo que significa entregar valor en equipo, sprint tras sprint.',
  },
  'panama.teamAlt': { en: 'Jose Najar with the Atom team', es: 'Jose Najar con el equipo de Atom' },
  'panama.flagAlt': { en: 'The flag of Panama flying over a park', es: 'La bandera de Panamá ondeando en un parque' },
  'consulting.title': { en: 'California, technical consulting', es: 'California, consultoría técnica' },
  'consulting.desc': {
    en: 'In 2026 I did my first technical consulting and audit for an end client in California. I debated ideas and worked through technical challenges in English with a programmer from India.',
    es: 'En 2026 hice mi primera consultoría y auditoría técnica para un cliente final en California. Debatí ideas y enfrenté retos técnicos en inglés junto a un programador de la India.',
  },
  'consulting.alt': { en: 'Jose Najar working on a laptop with two people at a café table', es: 'Jose Najar trabajando en una laptop con dos personas en la mesa de un café' },
  'israel.title': { en: 'Israel, with ILAN', es: 'Israel, con ILAN' },
  'israel.p1': {
    en: 'In 2026, thanks to ILAN Israel Innovation Network and Universidad del Istmo, I represented Guatemala in Israel and saw its innovation ecosystem up close: technology, agriculture, biotechnology and aerospace.',
    es: 'En 2026, gracias a ILAN Israel Innovation Network y a la Universidad del Istmo, representé a Guatemala en Israel y conocí de cerca su ecosistema de innovación: tecnología, agricultura, biotecnología y el sector aeroespacial.',
  },
  'israel.p2': {
    en: 'I came back with a clearer idea of how to start and structure a startup, where most of them fail, and how to look for investors who believe in the project.',
    es: 'Regresé con una idea más clara de cómo iniciar y estructurar una startup, en qué punto mueren la mayoría y cómo buscar inversionistas que crean en el proyecto.',
  },
  'israel.photoAlt': { en: 'Jose Najar holding a blue ILAN Israel Innovation Network folder', es: 'Jose Najar sosteniendo una carpeta azul de ILAN Israel Innovation Network' },
  'israel.groupAlt': { en: 'The group waving in front of the sea in Israel', es: 'El grupo saludando frente al mar en Israel' },

  // Awards
  'awards.title': { en: 'Recognition', es: 'Reconocimientos' },
  'atomAward.title': { en: 'First place, Atom DevDay 2026', es: 'Primer lugar, Atom DevDay 2026' },
  'atomAward.desc': {
    en: 'A hackathon by Atom, backed by Meta and Google Cloud, with 30 selected developers. Adrián Sánchez and I built the AI agent platform for a car dealership shown above.',
    es: 'Un hackathon de Atom, respaldado por Meta y Google Cloud, con 30 desarrolladores seleccionados. Junto a Adrián Sánchez construí la plataforma de agentes de IA para una concesionaria que aparece arriba.',
  },
  'atomAward.link': { en: "Read Universidad del Istmo's post", es: 'Leer la publicación de la Universidad del Istmo' },
  'atomAward.alt': { en: 'Atom DevDay 2026 event poster', es: 'Afiche del evento Atom DevDay 2026' },
  'ilanAward.title': { en: 'One of the winners in technology innovation, ILAN Awards 2025', es: 'Uno de los ganadores en innovación tecnológica, Premios ILAN 2025' },
  'ilanAward.desc': {
    en: 'Awarded by the Israel Innovation Network for my prototype that uses neural networks and clustering to predict local fashion trends.',
    es: 'Otorgado por Israel Innovation Network a mi prototipo con redes neuronales y clustering para predecir tendencias de moda locales.',
  },
  'ilanAward.link': { en: 'Read the article about the awards', es: 'Leer el artículo sobre los premios' },
  'ilanAward.alt': { en: 'ILAN Innovation Awards certificate for Jose Humberto Najar Venavente', es: 'Diploma de los Premios ILAN para José Humberto Najar Venavente' },
  'unisAward.title': { en: 'Academic distinction, 2026', es: 'Distinción académica, 2026' },
  'unisAward.desc': {
    en: 'Awarded by Universidad del Istmo for my academic performance in Computer Science and Systems Engineering.',
    es: 'Otorgada por la Universidad del Istmo por mi rendimiento académico en Ingeniería en Informática y Sistemas.',
  },
  'unisAward.alt': { en: 'Universidad del Istmo logo', es: 'Logo de la Universidad del Istmo' },

  // About
  'about.title': { en: 'About me', es: 'Sobre mí' },
  'about.description': {
    en: 'I am a Computer Science and Systems Engineer with over 3 years of professional experience in full stack development, AI automation, cloud integration and agile team leadership. I adapt quickly, solve technical problems and lead teams with clear communication.',
    es: 'Soy ingeniero en Informática y Sistemas con más de 3 años de experiencia profesional en desarrollo full stack, automatización con IA, integración en la nube y liderazgo de equipos ágiles. Me adapto rápido, resuelvo problemas técnicos y lidero equipos con comunicación clara.',
  },
  'about.education': { en: 'Education', es: 'Educación' },
  'about.degree': { en: "Bachelor's Degree in Computer Science and Systems Engineering", es: 'Ingeniería en Informática y Sistemas' },
  'about.school': { en: 'Universidad del Istmo, Guatemala, 2021 to 2026', es: 'Universidad del Istmo, Guatemala, 2021 a 2026' },
  'about.badgeAlt': { en: 'Conference badge with the name Jose Humberto Najar Venavente', es: 'Gafete del evento con el nombre Jose Humberto Najar Venavente' },
  'about.badgeCaption': { en: 'Regional Scrum Gathering Central America, November 2025', es: 'Regional Scrum Gathering Central America, noviembre de 2025' },
  'about.technologies': { en: 'Technologies I work with', es: 'Tecnologías con las que trabajo' },
  'tech.ai': { en: 'AI and machine learning', es: 'IA y machine learning' },
  'tech.languages': { en: 'Languages', es: 'Lenguajes' },
  'tech.frameworks': { en: 'Web and frameworks', es: 'Web y frameworks' },
  'tech.mobile': { en: 'Mobile', es: 'Móvil' },
  'tech.databases': { en: 'Databases', es: 'Bases de datos' },
  'tech.cloud': { en: 'Cloud', es: 'Nube' },
  'tech.devops': { en: 'DevOps and monitoring', es: 'DevOps y monitoreo' },
  'tech.lowcode': { en: 'Low-code and ERP', es: 'Low-code y ERP' },

  // Certifications
  'cert.title': { en: 'Certifications', es: 'Certificaciones' },
  'cert.open': { en: 'Open certificate:', es: 'Abrir certificado:' },

  // Contact
  'contact.title': { en: "Let's work together", es: 'Trabajemos juntos' },
  'contact.description': {
    en: "I'm available for freelance projects and job opportunities. Write to me and tell me what you need.",
    es: 'Estoy disponible para proyectos freelance y oportunidades laborales. Escríbeme y cuéntame qué necesitas.',
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'es' : 'en'))

  const t = (key: string): string => {
    return translations[key]?.[lang] || key
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider')
  return context
}
