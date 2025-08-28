
import React from 'react'

const Experience = ({ items }) => (
  <section id="experience" data-aos="fade-up">
    <h2>Experience</h2>
    <div className="grid grid-2">
      {items.map((x, i) => (
        <div className="card" key={i}>
          <div className="pill">{x.period}</div>
          <h3 style={{marginTop:8}}>{x.role} · {x.company}</h3>
          <ul>
            {x.points.map((p, j) => <li key={j} style={{marginBottom:6}}>{p}</li>)}
          </ul>
        </div>
      ))}
    </div>
  </section>
)
export default Experience
