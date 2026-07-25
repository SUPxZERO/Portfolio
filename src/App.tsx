import { ReactLenis } from '@studio-freight/react-lenis'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Experience } from './components/sections/Experience'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { Education } from './components/sections/Education'
import { Contact } from './components/sections/Contact'
import { Cursor } from './components/ui/Cursor'
import { NetworkBackground } from './components/ui/NetworkBackground'

function App() {
  return (
    <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
      <div className="min-h-screen bg-black text-white overflow-hidden relative">
        <div className="noise-overlay" />
        <NetworkBackground />
        <Cursor />
        
        <Header />
        
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </ReactLenis>
  )
}

export default App