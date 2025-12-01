import React from 'react'
import "./App"
import "./Navbar.css"

function Navbar() {
  const handleContactClick = () => {
    document.getElementById('Contact').scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <nav className="navbar">
      <div className="logo">LM</div>
      <ul className='nav-links'>
        <li><a href="#Home">Home</a></li>
        <li><a href="#About">About</a></li>
        <li><a href="#Projects">Portfolio</a></li>
        <li><a href="#Contact">Clients</a></li>
  </ul>
  <div className="contact-container">
    <button className="contact-btn" onClick={handleContactClick}>
       ✉️ Contact Me
      </button>
      </div>
  </nav>
     
  )
}

export default Navbar