import { LanguageProvider } from '@/context/LanguageContext'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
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
        <Abroad />
        <About />
        <Experience />
        <Projects />
        <Recognition />
        <Certifications />
      </main>
      <Contact />
    </LanguageProvider>
  )
}
