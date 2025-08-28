
import React from 'react'

const Contact = ({ info }) => (
  <section id="contact" data-aos="fade-up">
    <h2>Contact</h2>
    <div className="grid grid-2">
      <div className="card">
        <h3>Get in touch</h3>
        <p>Email: <a href={`mailto:${info.email}`}>{info.email}</a></p>
        <p>Phone: <a href={`tel:${info.phone}`}>{info.phone}</a></p>
        <p>Location: Lucknow, India</p>
      </div>
      <div className="card">
        <h3>Profiles</h3>
        <p><a href={info.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
        <p><a href={info.github} target="_blank" rel="noreferrer">GitHub</a></p>
      </div>
    </div>
  </section>
)
export default Contact
