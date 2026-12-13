import ProjectCard from "../_components/cards/ProjectCard";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  return (
    <div className="px-6 md:px-10 lg:px-16 pt-6 md:pt-10 lg:pt-14 pb-32">
      <h1 className="mb-12">Projects</h1>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 xl:grid-cols-3">
        {projects
          .slice()
          .reverse()
          .map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
      </div>
    </div>
  );
}
