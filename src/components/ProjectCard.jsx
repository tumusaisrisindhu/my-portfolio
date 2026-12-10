import { ArrowRight, ArrowUpRight, ArrowLeftRight, Calculator, CloudSun, Code2, Gamepad2, Grid3X3, ListChecks, Plus, Ticket } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

const motifs = {
  utilities: [Calculator, ArrowLeftRight, CloudSun],
  games: [Grid3X3, Ticket],
  interest: [Calculator],
  converter: [ArrowLeftRight],
  weather: [CloudSun],
  tic: [Grid3X3],
  housie: [Ticket],
  todo: [ListChecks],
  "upcoming-one": [Code2],
  "upcoming-two": [Plus],
};

export function ProjectArt({ art }) {
  return (
    <div className={`project-art art-${art}`} aria-hidden="true">
      <div className="art-tiles">
        {motifs[art].map((Icon, index) => <span key={index}><Icon strokeWidth={1.5} /></span>)}
      </div>
    </div>
  );
}

export function TechTags({ tech }) {
  return <ul className="tags" aria-label="Technology stack">{tech.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function SourceLink({ project }) {
  return <a className="button secondary small" href={project.repo} target="_blank" rel="noreferrer"><FaGithub /> GitHub <ArrowUpRight size={14} /></a>;
}

export default function ProjectCard({ project, collectionItem = false }) {
  const { title, description, path, tech, art, game } = project;
  return (
    <article className={path ? "project-card linked" : "project-card upcoming"}>
      <ProjectArt art={art} />
      <div className="project-card-body">
        <h3>{path ? <Link className="card-link" to={path}>{title}</Link> : title}</h3>
        {path ? (
          <>
            <p>{description}</p>
            <TechTags tech={tech} />
            <div className="actions project-actions">
              {collectionItem && <SourceLink project={project} />}
              <span aria-hidden="true" className="card-action">
                {game ? <><Gamepad2 size={17} /> Play Game</> : collectionItem ? "Live Demo" : path.endsWith("/todo") ? "Open Application" : "Explore Collection"}
                <ArrowRight size={17} />
              </span>
            </div>
          </>
        ) : <p>Coming soon</p>}
      </div>
    </article>
  );
}
