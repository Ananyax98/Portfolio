
import React from 'react'

const Skills = ({ items }) => (
  <section id="skills" data-aos="fade-up">
    <h2>Skills</h2>
    <div className="grid grid-3">
      {items.map((s, i) => (
        <div className="card" key={i}>
          <h3>{s.title}</h3>
          <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
            {s.stack.map((t, j) => <span className="pill" key={j}>{t}</span>)}
          </div>
        </div>
      ))}
    </div>
  </section>
)
export default Skills
