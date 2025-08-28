
import React from 'react'

const Footer = () => (
  <footer>
    <div className="container">
      <div style={{display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:12}}>
        <span>© <span id="year">{new Date().getFullYear()}</span> Ananya Singh</span>
        <span>
          <a href="https://linkedin.com/in/ananya-singh-3a155224a" target="_blank" rel="noreferrer">LinkedIn</a> · 
          <a href="https://github.com/Ananyax98" target="_blank" rel="noreferrer" style={{marginLeft: 8}}>GitHub</a>
        </span>
      </div>
    </div>
  </footer>
)
export default Footer
