import React from "react";
import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">Get in Touch</h2>
      <p className="contact-subtitle">Let’s connect and build something great!</p>

      <div className="contact-info">
        <div className="contact-item">
          <FaEnvelope className="contact-icon" />
          <a href="mailto:pavankumarkarre143@gmail.com">pavankumarkarre143@gmail.com</a>
        </div>

        <div className="contact-item">
          <FaWhatsapp className="contact-icon whatsapp" />
          <a
            href="https://wa.me/919390365070"
            target="_blank"
            rel="noopener noreferrer"
          >
            +91 93903 65070
          </a>
        </div>

        <div className="contact-item">
          <FaMapMarkerAlt className="contact-icon" />
          <span>Hyderabad, India</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
