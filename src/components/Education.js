import React from "react";
import "./Education.css";
import { FaSchool, FaUniversity, FaBook } from "react-icons/fa";

const Education = () => {
  return (
    <section id="education" className="education-section">
      <h2 className="education-title">Education Roadmap</h2>

      <div className="timeline">
        {/* 10th Class */}
        <div className="timeline-item">
          <div className="timeline-icon">
            <FaSchool />
          </div>
          <div className="timeline-content">
            <h3>Kamala Concept School</h3>
            <p className="duration">2018 – 2019</p>
            <p className="score">CGPA: <b>9.2 / 10</b></p>
          </div>
        </div>

        {/* Intermediate */}
        <div className="timeline-item">
          <div className="timeline-icon">
            <FaBook />
          </div>
          <div className="timeline-content">
            <h3>Sri Gudibandi Somi Reddy Junior College</h3>
            <p className="duration">2019 – 2021</p>
            <p className="score">Marks: <b>725 / 1000</b></p>
          </div>
        </div>

        {/* B.Tech */}
        <div className="timeline-item">
          <div className="timeline-icon">
            <FaUniversity />
          </div>
          <div className="timeline-content">
            <h3>Godavari Institute of Engineering and Technology</h3>
            <p className="duration">2021 – 2025</p>
            <p className="degree">B.Tech – Cybersecurity</p>
            <p className="score">CGPA: <b>8.0 / 10</b></p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
