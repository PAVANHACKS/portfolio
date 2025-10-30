import React, { useState } from "react";
import "./Certifications.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

/*
  I imported the files using the names you gave.
  If your actual filenames include different extensions (.png/.jpg/.jpeg),
  update the import paths below to match exactly.
*/
import aimers_certificate from "../assets/aimers_certificate.jpg";
import certificate_1 from "../assets/certificate 1.png";
import certificate from "../assets/certificate.png";
import cyber_threat from "../assets/CertificateOfCompletion_The Cybersecurity Threat Landscape_page-0001.jpg";
import intro_cyber from "../assets/Introduction_to_Cybersecurity_certificate_.jpg";
import java_cert from "../assets/infosys springboard.jpg";
import python_cert from "../assets/Python.jpg";
import intern_cert from "../assets/software_engineer_intern certificate_page-0001.jpg";
import ongc_cert from "../assets/Ongc.jpg";
import microsoft_cert from "../assets/microsoft 2.0.jpg";
import spypro_cert from "../assets/spypro_workshop.jpg";
import technohacks_cert from "../assets/Technohacks_internship.jpg";

const certificates = [
  {
    title: "Aimers Certificate",
    image: aimers_certificate,
    desc: "Aimers program certificate",
  },
  {
    title: "Certificate 1",
    image: certificate_1,
    desc: "Certificate from schooling",
  },
  {
    title: "Certificate (general)",
    image: certificate,
    desc: "Another certificate",
  },
  {
    title: "Certificate of Completion — The Cybersecurity Threat Landscape",
    image: cyber_threat,
    desc: "Course: The Cybersecurity Threat Landscape",
  },
  {
    title: "Introduction to Cybersecurity",
    image: intro_cyber,
    desc: "Intro to Cybersecurity course certificate",
  },
  
  {
    title: "JAVA Certificate",
    image: java_cert,
    desc: "Java course completion",
  },
  {
    title: "Python Certificate",
    image: python_cert,
    desc: "Python course completion",
  },
  {
    title: "Software Engineer Intern Certificate",
    image: intern_cert,
    desc: "Internship completion certificate",
  },
  {
    title: "ONGC Certificate",
    image: ongc_cert,
    desc: "Training / certificate",
  },
  {
    title: "Microsoft 2.0",
    image: microsoft_cert,
    desc: "Microsoft program certificate",
  },
  {
    title: "SpyPro Workshop",
    image: spypro_cert,
    desc: "Workshop certificate",
  },
  {
    title: "Technohacks Internship",
    image: technohacks_cert,
    desc: "Technohacks internship certificate",
  },
];

const Certifications = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((p) => (p + 1) % certificates.length);
  const prev = () => setCurrent((p) => (p - 1 + certificates.length) % certificates.length);

  // Allow arrow keys for convenience
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="certifications" className="certifications-section">
      <h2 className="certifications-title">My Certifications</h2>

      <div className="certification-wrapper">
        <button className="cert-arrow left" onClick={prev} aria-label="Previous certificate">
          <FaChevronLeft />
        </button>

        <div className="cert-card">
          <div className="cert-image-wrapper">
            <img
              src={certificates[current].image}
              alt={certificates[current].title}
              loading="lazy"
            />
          </div>
          <div className="cert-meta">
            <h3>{certificates[current].title}</h3>
            <p>{certificates[current].desc}</p>
            <p className="cert-index">{current + 1} / {certificates.length}</p>
          </div>
        </div>

        <button className="cert-arrow right" onClick={next} aria-label="Next certificate">
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
};

export default Certifications;
