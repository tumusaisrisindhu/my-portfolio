import { BookOpen, GraduationCap, Layers3 } from "lucide-react";
import Reveal from "./Reveal";

const education = [
  { Icon: Layers3, dates: "2026–Present", title: "Python Full Stack with GenAI", school: "NextWave Intensive Program" },
  { Icon: GraduationCap, dates: "2021–2025", title: "B.Tech in Computer Science and Data Science", school: "Raghu Institute of Technology", result: "CGPA 7.74" },
  { Icon: BookOpen, title: "Intermediate", school: "Tirumala Mahila Junior Kalasala", result: "93.3%" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap about-layout">
        <Reveal>
          <h2>About Me</h2>
          <p className="section-copy">I’m a developer with a background in Computer Science and Data Science. I enjoy building responsive React interfaces and writing the Flask APIs that make them useful.</p>
          <p className="section-copy">My projects include task management, games, and everyday utilities. I’m currently developing my Python full-stack skills and learning how to integrate generative AI into web applications.</p>
        </Reveal>
        <div className="education">
          <Reveal><h3 className="subheading">Education Journey</h3></Reveal>
          <ol className="timeline">
            {education.map(({ Icon, dates, title, school, result }) => (
              <Reveal as="li" key={title}>
                <span className="timeline-icon"><Icon size={17} aria-hidden="true" /></span>
                <div className="timeline-card surface">
                  {dates && <p className="mono date">{dates}</p>}
                  <h4>{title}</h4>
                  <p className="timeline-school">{school}</p>
                  {result && <p className="timeline-result mono">{result}</p>}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
