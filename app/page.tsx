import { LanguageProvider } from '@/context/LanguageContext'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Contributions from '@/components/Contributions'
import Projects from '@/components/Projects'
import Abroad from '@/components/Abroad'
import Recognition from '@/components/Recognition'
import About from '@/components/About'
import Certifications from '@/components/Certifications'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <Contributions />
        <Projects />
        <Experience />
        <Abroad />
        <Recognition />
        <About />
        <Certifications />
      </main>
      <Contact />
    </LanguageProvider>
  )
}
