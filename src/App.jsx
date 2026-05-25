// ─────────────────────────────────────────────
//  src/App.jsx
// ─────────────────────────────────────────────
import { useRef } from 'react'
import { useParticleCanvas }  from './hooks/useParticleCanvas'
import { useScrollAnimation } from './hooks/useScrollAnimation'
import Navbar          from './components/layout/Navbar'
import Footer          from './components/layout/Footer'
import Hero            from './components/sections/Hero'
import FrontendSection from './components/sections/FrontendSection'
import BackendSection  from './components/sections/BackendSection'
import MobileSection   from './components/sections/MobileSection'
import Skills          from './components/sections/Skills'
import Contact         from './components/sections/Contact'
import './styles/globals.css'
import './styles/Gallery.css'
import './styles/Sections.css'

export default function App() {
  const canvasRef = useRef(null)
  useParticleCanvas(canvasRef)
  useScrollAnimation()

  return (
    <>
      <canvas id="bg-canvas" ref={canvasRef} />
      <Navbar />
      <Hero />
      <FrontendSection />
      <BackendSection />
      <MobileSection />
      <Skills />
      <Contact />
      <Footer />
    </>
  )
}
