import ProjectCard from "../_components/cards/ProjectCard";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  return (
    <div>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
