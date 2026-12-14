import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { About } from './components/About.tsx'
import { Services } from './components/Services.tsx'
import { Skills } from './components/Skills.tsx'
import { Contact } from './components/Contact.tsx'
import { Footer } from './components/Footer.tsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
