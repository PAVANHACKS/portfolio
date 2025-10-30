import React from "react";
import "./About.css";
import myPhoto from "../assets/photome.jpg"; // replace with your image path

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* Left Side Image */}
        <div className="about-image">
          <img src={myPhoto} alt="Pavan Kumar" />
        </div>

        {/* Right Side Text */}
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            Hi, I’m <b>Pavan Kumar Karre</b>, a passionate <b>Java Full Stack Developer</b>,
            <b> Cybersecurity Enthusiast</b>, and <b>AI Learner</b> dedicated to building secure,
            scalable, and efficient solutions. I love solving real-world challenges through
            innovative technologies and continuous learning.
          </p>

<a href="/PavankumarK_Java_Developer_Resume (2).pdf" download className="download-btn">
            ⬇️ Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
