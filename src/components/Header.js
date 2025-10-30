import React, { useEffect, useState } from "react";
import { FaLinkedin, FaGithub, FaCode } from "react-icons/fa";
import "./Header.css";
import myPhoto from "../assets/photome.jpg";

function Header() {
  const titles = ["Java Developer", "Cybersecurity Enthusiast", "AI Engineer"];
  const [currentTitle, setCurrentTitle] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing animation logic
  useEffect(() => {
    if (index === titles.length) return;
    const timeout = setTimeout(() => {
      const fullTitle = titles[index];

      if (!isDeleting) {
        setCurrentTitle(fullTitle.substring(0, subIndex + 1));
        setSubIndex((prev) => prev + 1);

        if (subIndex + 1 === fullTitle.length) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        setCurrentTitle(fullTitle.substring(0, subIndex - 1));
        setSubIndex((prev) => prev - 1);

        if (subIndex === 0) {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 60 : 120);

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, index]);

  return (
    <section className="header-section" id="home">
      <div className="header-content">
        {/* Left Section (Text) */}
        <div className="header-text">
          <h1 className="name">I'm Pavan Kumar</h1>
          <h2 className="title">
            {currentTitle}
            <span className="cursor">|</span>
          </h2>

          <div className="social-icons">
            <a
              href="https://www.linkedin.com/in/pavankumarkarre/"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/PAVANHACKS"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://leetcode.com/u/pavankumarkarre143/"
              target="_blank"
              rel="noopener noreferrer"
              title="LeetCode"
            >
              <FaCode />
            </a>
          </div>
        </div>

        {/* Right Section (Modern Image) */}
        <div className="header-image">
          <div className="image-wrapper">
            <img src={myPhoto} alt="Pavan Kumar" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Header;
