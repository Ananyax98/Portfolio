
import React from 'react'
import { Particles } from 'react-tsparticles'
import { loadFull } from 'tsparticles'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Experience from './sections/Experience.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import Hackathons from './sections/Hackathons.jsx'
import Contact from './sections/Contact.jsx'
import data from './data/content.js'

const App = () => {
  const particlesInit = async (engine) => { await loadFull(engine) }
  return (
    <>
      <Particles
        id="tsparticles"
        init={particlesInit}
        style={{ position: 'fixed', inset: 0, zIndex: 0 }}
        options={{
          fullScreen: { enable: false },
          background: { color: { value: 'transparent' } },
          fpsLimit: 60,
          interactivity: {
            events: { onHover: { enable: true, mode: 'repulse' }, resize: true },
            modes: { repulse: { distance: 80, duration: 0.4 } }
          },
          particles: {
            number: { value: 55, density: { enable: true, area: 900 } },
            color: { value: '#60a5fa' },
            links: { enable: true, color: '#60a5fa', distance: 130, opacity: 0.25, width: 1 },
            move: { enable: true, speed: 1.1, outModes: { default: 'bounce' } },
            opacity: { value: 0.3 },
            size: { value: { min: 1, max: 3 } }
          },
          detectRetina: true
        }}
      />
      <Header />
      <main style={{ position:'relative', zIndex: 1 }}>
        <div className="container">
          <Hero info={data.hero} />
          <About about={data.about} />
          <Experience items={data.experience} />
          <Projects items={data.projects} />
          <Skills items={data.skills} />
          <Hackathons items={data.hackathons} />
          <Contact info={data.contact} />
        </div>
      </main>
      <Footer />
    </>
  )
}
export default App
