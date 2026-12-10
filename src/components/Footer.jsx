import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { github, linkedin, name } from "../profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p>© {new Date().getFullYear()} {name}</p>
        <div className="actions">
          <a className="social" href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          {linkedin && <a className="social" href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>}
          <button type="button" className="social" onClick={() => window.scrollTo({ top: 0, behavior: "auto" })} aria-label="Scroll to top"><ArrowUp size={17} /></button>
        </div>
      </div>
    </footer>
  );
}
