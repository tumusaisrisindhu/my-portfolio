import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { collections, projects, upcomingProjects } from "../projectData";

const featured = [collections.utilities, collections.games, projects.todo];

export default function Projects() {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Reveal>
          <h2>Projects</h2>
          <p className="section-copy">Interactive applications built with React, Python, and Flask.</p>
        </Reveal>
        <div className="project-grid">
          {featured.map((project, index) => (
            <Reveal className="project-reveal" delay={index * 0.08} key={project.path}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
        <div id="more-projects">
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.25 }}
                className="project-expansion"
              >
                <div className="project-grid">{upcomingProjects.map((project) => <ProjectCard project={project} key={project.art} />)}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="more-actions">
          <button className="button secondary" type="button" aria-controls="more-projects" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? "Show Less" : "View More Projects"} <ChevronDown size={17} className={expanded ? "flipped" : ""} />
          </button>
        </div>
      </div>
    </section>
  );
}
