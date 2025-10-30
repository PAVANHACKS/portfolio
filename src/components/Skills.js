import React from "react";
import "./Skills.css";

// Import Icons
import {
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaDocker,
  FaLinux,
  FaBrain,
  FaShieldAlt,
  FaCuttlefish,
  FaCode, // ✅ Replacement for VS Code icon
} from "react-icons/fa";

import {
  SiMongodb,
  SiOracle,
  SiVercel,
  SiLeetcode,
  SiScikitlearn,
  SiExpress,
} from "react-icons/si";

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">My Skills</h2>

      <div className="skills-grid">
        {/* Programming Languages */}
        <div className="skill-box">
          <h3>Programming Languages</h3>
          <ul>
            <li><FaJava className="icon" /> Java</li>
            <li><FaPython className="icon" /> Python (Basic)</li>
            <li><FaCuttlefish className="icon" /> C</li>
          </ul>
        </div>

        {/* Frontend Development */}
        <div className="skill-box">
          <h3>Frontend Development</h3>
          <ul>
            <li><FaHtml5 className="icon" /> HTML</li>
            <li><FaCss3Alt className="icon" /> CSS</li>
            <li><FaJsSquare className="icon" /> JavaScript</li>
            <li><FaReact className="icon" /> React.js</li>
          </ul>
        </div>

        {/* Backend Development */}
        <div className="skill-box">
          <h3>Backend Development</h3>
          <ul>
            <li><FaNodeJs className="icon" /> Node.js</li>
            <li><SiExpress className="icon" /> Express.js</li>
            <li><SiMongodb className="icon" /> MongoDB</li>
            <li><SiOracle className="icon" /> Oracle Database</li>
          </ul>
        </div>

        {/* Tools and Technologies */}
        <div className="skill-box">
          <h3>Tools & Technologies</h3>
          <ul>
            <li><FaGitAlt className="icon" /> Git & GitHub</li>
            <li><FaCode className="icon" /> VS Code</li> {/* ✅ Fixed */}
            <li><FaDocker className="icon" /> Docker</li>
            <li><FaLinux className="icon" /> Linux</li>
            <li><SiLeetcode className="icon" /> LeetCode</li>
            <li><SiVercel className="icon" /> Deployment</li>
          </ul>
        </div>

        {/* Artificial Intelligence */}
        <div className="skill-box">
          <h3>Artificial Intelligence</h3>
          <ul>
            <li><FaBrain className="icon" /> Machine Learning Basics</li>
            <li><SiScikitlearn className="icon" /> Scikit-learn</li>
            <li><FaBrain className="icon" /> Data Preprocessing</li>
            <li><FaBrain className="icon" /> Model Evaluation</li>
          </ul>
        </div>

        {/* Cybersecurity */}
        <div className="skill-box">
          <h3>Cybersecurity</h3>
          <ul>
            <li><FaShieldAlt className="icon" /> Network Security</li>
            <li><FaShieldAlt className="icon" /> Vulnerability Assessment</li>
            <li><FaShieldAlt className="icon" /> Ethical Hacking Basics</li>
            <li><FaShieldAlt className="icon" /> Phishing Detection Systems</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
