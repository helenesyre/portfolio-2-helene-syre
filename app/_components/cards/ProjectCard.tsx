import type { Project } from "../../_lib/types";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div>
      <h2>{project.title}</h2>
      <p>{project.subtitle}</p>
      <p>{project.description}</p>
      {project.tags && (
        <ul>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
      {project.gitHubUrl && (
        <a href={project.gitHubUrl} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          Live
        </a>
      )}
      {project.projectUrl && (
        <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
          Project
        </a>
      )}
      <a href={`/projects/${project.slug}`}>view details</a>
    </div>
  );
}
