
import "./Client.css"
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      form.current,
      "YOUR_USER_ID"
    )
    .then(
      (result) => {
        alert("Message sent successfully!");
        form.current.reset();
      },
      (error) => {
        alert("Oops, something went wrong. Please try again.");
      }
    );
  };
  return (
    <section id='Contact' className='Contactsection'>
       <h2 className='contact'>Contact Me</h2>
       <p className='please'>Please fill out the form below to discuss any work opportunties</p>
        <div className="contact-box"></div>
       <form ref={form} onSubmit={sendEmail} className="contact-form-vertical">
        <input type="text" name="user_name" placeholder="Your Name" required />
        <input type="email" name="user_email" placeholder="Your Email" required />
        <input type="text" name="message" placeholder="Your Message" required />
        <button type="submit" className="submit-btn">submit</button>
      </form>
     
    </section>
  )
}

export default Contact