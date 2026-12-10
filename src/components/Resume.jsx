import { Download, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import { resumePdf, resumeView } from "../profile";

export default function Resume() {
  return (
    <section id="resume" className="section">
      <Reveal className="wrap resume-row">
        <h2>Resume</h2>
        <div className="actions">
          <a className="button secondary" href={resumeView} target="_blank" rel="noreferrer">View Resume <ExternalLink size={16} /></a>
          <a className="button primary" href={resumePdf} download>Download Resume <Download size={16} /></a>
        </div>
      </Reveal>
      <details className="wrap resume-preview">
        <summary>Preview PDF</summary>
        <iframe title="Resume preview" src={resumePdf} loading="lazy" />
      </details>
    </section>
  );
}
