import React from 'react'
import { Typewriter } from 'react-simple-typewriter'
import { FaHandPeace } from 'react-icons/fa' // hand icon

const Hero = ({ info }) => {
  return (
    <section className="hero" aria-label="Intro">
      <div style={{position:"relative"}} data-aos="zoom-in">
        <img 
          src="/profile.jpg" 
          alt="Profile" 
          style={{
            width:"100%", 
            maxWidth:"320px",
            height:"550px", 
            borderRadius:"15%", 
            border:"3px solid var(--glass-border)", 
            boxShadow:"0 20px 60px rgba(0,0,0,0.5)"
          }} 
        />
      </div>
      <div className="hero-card" data-aos="fade-right">
        <p className="pill flex items-center gap-2">
          <FaHandPeace style={{ color: "#facc15" }} /> {/* Yellow hand */}
          Hi, This is Ananya Singh
        </p>

        <h1>
          <Typewriter
            words={['Data Engineer', 'Web Developer', 'AI-ML Enthusiast']}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </h1>

        <p>{info.subtitle}</p>
        <div style={{display:'flex', gap:12, marginTop:16}}>
          <a className="btn" href="#projects">View Projects</a>
          <a className="btn" href="/resume.pdf" download>Download Resume</a>
        </div>
      </div>
      <div className="grid" data-aos="fade-left">
        <div className="card">
          <h3>Current Role</h3>
          <p>{info.current}</p>
        </div>
        <div className="card">
          <h3>Location</h3>
          <p>Lucknow, India</p>
        </div>
        <div className="card">
          <h3>Links</h3>
          <p>
            <a href={info.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> ·{" "}
            <a href={info.github} target="_blank" rel="noreferrer">GitHub</a>
          </p>
        </div>
      </div>
    </section>
  )
}
export default Hero
