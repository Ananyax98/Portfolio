
import React from 'react'

const Header = () => {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand heading-shimmer">
          <div className="brand-badge">A</div>
          <span>Ananya Singh</span>
        </div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#hackathons">Hackathons</a>
          <a href="#contact" className="btn">Contact</a>
        </nav>
      </div>
    </header>
  )
}
export default Header
