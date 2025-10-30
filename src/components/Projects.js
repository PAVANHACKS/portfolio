import React from "react";
import "./Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Phishing Website Detection Using Machine Learning",
    description:
      "Built a model to detect phishing websites using Python, Scikit-learn, and NLP. Preprocessed URL data, extracted features, and trained classifiers to achieve high prediction accuracy.",
    tech: ["Python", "Scikit-learn", "NLP", "ML"],
    github: "https://github.com/PAVANHACKS",
    demo: "#",
    image:
      "https://jpinfotech.org/wp-content/uploads/2023/01/JPPY2223-Detection-of-Phishing-Websites.jpg",
  },
  {
    title: "AI-Based Intrusion Detection System",
    description:
      "Developed an AI-powered Intrusion Detection System using Java and ML models to monitor and classify malicious network activity for enhanced cybersecurity.",
    tech: ["Java", "Machine Learning", "Cybersecurity"],
    github: "https://github.com/PAVANHACKS",
    demo: "#",
    image:
      "https://d20ohkaloyme4g.cloudfront.net/img/document_thumbnails/28827fd75ca4074d21826e86166f8194/thumb_1200_927.png",
  },
  {
    title: "Online Event Booking System",
    description:
      "A full-stack web app developed using Java, Spring Boot, and React that allows users to browse, book, and manage events seamlessly with a responsive design.",
    tech: ["React", "Java", "Spring Boot", "MySQL"],
    github: "https://github.com/PAVANHACKS",
    demo: "#",
    image:
      "https://simplybook.me/build/images/main-page/more-bookings-carousel/events/preview-simply-simplysite.181ca3f6.png",
  },
  {
    title: "Email Spam Detector",
    description:
      "Designed a machine learning project that classifies email content as spam or non-spam using Python and Scikit-learn for text feature extraction.",
    tech: ["Python", "NLP", "Scikit-learn"],
    github: "https://github.com/PAVANHACKS",
    demo: "#",
    image:
      "https://repository-images.githubusercontent.com/427658257/2e51a943-0ec0-4198-94ec-e4efeeb0d068",
  },
  {
    title: "Netflix Clone (UI + Basic Player)",
    description:
      "A responsive Netflix-like UI built with React that showcases movie lists, search, and a basic video player integration. Focused on UI/UX and state management using React hooks and context.",
    tech: ["React", "CSS", "HTML", "JavaScript"],
    github: "https://github.com/PAVANHACKS",
    demo: "#",
    image:
      "https://user-images.githubusercontent.com/108225877/181223817-ba7729b4-92a7-49b7-b456-cc9b74c6aec7.png",
  },
  {
    title: "Enhanced Alert Generating System (DoS Attacker IP)",
    description:
      "Real-time alerting system to detect and generate enhanced alerts for DoS attack patterns. Captures suspicious traffic, identifies probable attacker IPs, and triggers notifications for SOC analysts.",
    tech: ["Python", "Flask", "Socket.io", "Cybersecurity", "Monitoring"],
    github: "https://github.com/PAVANHACKS",
    demo: "#",
    image:
      "https://user-images.githubusercontent.com/33704360/38769260-91bfc362-3fb4-11e8-86c6-d5a3ca13c31a.PNG",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-title">My Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub /> Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaExternalLinkAlt /> Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
