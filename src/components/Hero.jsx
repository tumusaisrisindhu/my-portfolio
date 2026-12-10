import { ArrowDown, ArrowRight, Download, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";
import { github, linkedin, name, portrait, resumePdf, resumeView } from "../profile";

export default function Hero() {
  return (
    <section id="hero" className="hero-section wrap">
      <div className="hero-copy">
        <p className="greeting"><span aria-hidden="true" /> Hello, I’m</p>
        <h1>{name}<span>.</span></h1>
        <p className="hero-role">Python Full Stack Developer <span aria-hidden="true">|</span> React Developer</p>
        <p className="hero-description">I build responsive web applications with React, Python, Flask, and SQL, connecting simple interfaces to APIs that solve everyday problems.</p>
        <div className="actions">
          <Link className="button primary" to="/#projects">View Projects <ArrowRight size={17} /></Link>
          <a className="button secondary" href={resumeView} target="_blank" rel="noreferrer"><FileText size={17} /> View Resume</a>
          <a className="button secondary" href={resumePdf} download><Download size={17} /> Download Resume</a>
        </div>
        <div className="hero-socials">
          <a className="social" href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          {linkedin && <a className="social" href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>}
        </div>
      </div>
      <figure className="hero-visual portrait">
        <img src={portrait} alt={name} width="974" height="1280" />
      </figure>
      <Link className="hero-scroll" to="/#about" aria-label="Scroll to About Me"><ArrowDown size={18} /></Link>
    </section>
  );
}
