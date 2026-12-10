import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import ProjectCard, { ProjectArt, SourceLink, TechTags } from "../components/ProjectCard";

function BackToProjects() {
  return <Link className="back-link" to="/#projects"><ArrowLeft size={16} /> Back to Projects</Link>;
}

export function CollectionPage({ collection }) {
  return (
    <div className="wrap project-page">
      <BackToProjects />
      <div className="page-heading">
        <h1>{collection.title}</h1>
        <p>{collection.description}</p>
      </div>
      <div className="project-grid">{collection.items.map((project) => <ProjectCard key={project.path} project={project} collectionItem />)}</div>
    </div>
  );
}

export function ProjectPage({ project, collection, children }) {
  return (
    <div className="wrap project-page">
      <div className="project-breadcrumb">
        <BackToProjects />
        {collection && <Link to={collection.path}>{collection.title}</Link>}
      </div>
      <header className="page-heading">
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </header>
      <div className="app-frame">{children}</div>
      <section className="project-overview surface">
        <ProjectArt art={project.art} />
        <div>
          <h2>Project Overview</h2>
          <ul className="project-features">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <TechTags tech={project.tech} />
          <SourceLink project={project} />
        </div>
      </section>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="wrap project-page">
      <div className="page-heading">
        <h1>Page not found</h1>
        <p>This address does not match a portfolio page.</p>
      </div>
      <BackToProjects />
    </div>
  );
}
