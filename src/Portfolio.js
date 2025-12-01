import React from 'react'
import "./Portfolio.css"
import two from "./Images/two.jpeg";
import one from "./Images/one.jpeg";
import four from "./Images/four.jpeg";

function Projects() {
  return (
    <section id='Projects' className='Projectsection'>
        <h2 className='my'>My Portfolio</h2>
        <p className='pride'>I take pride in paying attention to the smallest details and making sure that my work is 
          pixel perfect.I am excited to bring my skills and expirience to help business acheive
          their goals and create a strong online presence.
</p>  
 <div className="projects-container">
        <div className="project-box">
           <img src={two} alt="two" width="200" />
            <a href="#" className="project-link">View Project</a>
          </div>
          <div className="project-box1">
           <img src={one} alt="one" width="200" />
            <a href="#" className="project-link">View Project</a>
          </div>
          <div className="project-box2">
           <img src={four} alt="four" width="200" />
            <a href="#" className="project-link">View Project</a>
         </div> 
       </div> 
         <div className="see-more-box">
        <a href="#" className="see-more-link">See More →</a>
      </div>    
<h2 className='ex'>Experience</h2>
<p className='free'>Worked as a freelance Full Stack Developer in FREELANCERX,delivering end-to-end web solutions with a focus one
  <br></br>performance,scalability and user-friendly design.
</p>
       
    </section>
  )
}

export default Projects