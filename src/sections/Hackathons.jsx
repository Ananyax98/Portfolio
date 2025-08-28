
import React from 'react'

const Hackathons = ({ items }) => (
  <section id="hackathons" data-aos="fade-up">
    <h2>Hackathons</h2>
    <div className="grid grid-2">
      {items.map((h, i) => (
        <div className="card" key={i}>
          <h3>{h.name}</h3>
          <ul>
            {h.points.map((p, j) => <li key={j}>{p}</li>)}
          </ul>
        </div>
      ))}
    </div>
  </section>
)
export default Hackathons
