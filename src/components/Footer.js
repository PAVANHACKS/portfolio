import React from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <h3 className="footer-name">Pavankumar Karre</h3>

        <div className="footer-icons">
          <a
            href="https://github.com/PAVANHACKS"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/pavankumar-karre"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram />
          </a>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} Pavankumar Karre — All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
