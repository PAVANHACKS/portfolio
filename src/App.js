import React from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";



import "./App.css";

function App() {
  return (
    <div>
      <Navbar />
      <Header />

      <About />

      <Skills />

 <Education />

      <Projects />
      <Certifications />
        <Contact />

        <Footer />

       

     
    </div>
  );
}

export default App;
