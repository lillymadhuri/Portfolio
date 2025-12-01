import React from "react";
import "./Footer.css";
import { FaGithub } from "react-icons/fa6";
import { BiLogoGmail } from "react-icons/bi";
import { FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="social-icons">
        <a href="https://github.com/lillymadhuri" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>
        <a href="https://www.instagram.com/lilly_madhuri" target="_blank" rel="noreferrer">
          <FaInstagram  />
        </a>
        <a href="lillymadhurililly@gmail.com">
          <BiLogoGmail />
        </a>
        </div>
      <p>© {new Date().getFullYear()} Lilly Madhuri. All rights reserved.</p>
    </footer>
  );
}

export default Footer