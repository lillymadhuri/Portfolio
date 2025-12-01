import React from 'react'
import "./About.css"

function About() {
  return (
    <section id='About' className='Aboutsection'>
        <h2 className='what'>What I do</h2>
        <p className='Full'>I'm dedicated Full Stack Developer with a passion for creating and efficient web applications.I enjoy
          turning complex problems into simple,elegant and user-friendly
          solutions while ensuring seamless and engaging user expiriences.
      </p>
      <div className="skills-buttons">
        <button className="skill-btn">
          Frontend: HTML, CSS, JavaScript, React
        </button>
        <button className="skill-btn">
          Backen:Java,JDBC,Spring Boot
        </button>
        <button className="skill-btn">
          Database: MySQL, Git
        </button>
        <button className="skill-btn">
          Tools: Git, GitHub, VS Code, Postman
        </button>
      </div>
    </section>
  )
}

export default About