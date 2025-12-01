import React from 'react'
import "./Home.css"
function Home() {
   const handleHireClick = () => {
    document.getElementById('Contact').scrollIntoView({ behavior: 'smooth' })
   }
  return (
      <section id='Home' className='sectionhome'>
      <h1 className='Hi'> Hello,</h1>
      <h1 className='I'> I'm Lilly Madhuri</h1>
      <h2 className='Soft'>Full Stack Developer</h2>
      <p className='Am'> I am skilled web designer with experience in creating 
      visually appealing and user friendly websites.</p>
      <div className="button-container">
      <button className="hire-btn" onClick={handleHireClick}>
      💼Hire Me
      </button>
      </div>
       </section>
  )
}

export default Home