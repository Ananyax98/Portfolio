import React from 'react'
import Tilt from 'react-parallax-tilt'

const Projects = ({ items }) => (
  <section id="projects" data-aos="fade-up">
    <h2>Projects</h2>
    <div className="grid grid-3">
      {items.map((p, i) => (
        <Tilt
          glareEnable={true}
          glareMaxOpacity={0.25}
          tiltMaxAngleX={8}
          tiltMaxAngleY={8}
          key={i}
        >
          <a
            href={p.link}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <article
              className="card float"
              style={{ display: 'flex', flexDirection: 'column', justifyContent:'space between', gap: 10, height:'100%' }}
            >
              <h3>{p.name}</h3>
              <p style={{ color: 'var(--muted)' }}>{p.desc}</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {p.tags.map((t, k) => (
                  <span className="pill" key={k}>{t}</span>
                ))}
              </div>
              {p.link && <span className="btn">Open</span>}
            </article>
          </a>
        </Tilt>
      ))}
    </div>
  </section>
)

export default Projects
