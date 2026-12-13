import { projects } from "./data/projects";
import ProjectCard from "./_components/cards/ProjectCard";
import Button from "./_components/ui/Button";
import Header from "./_components/header/Header";
import ServicesList from "./_components/ui/ServicesList";

export default function Home() {
  return (
    <div>
      <Header />
      {/* Services section */}
      <ServicesList />
      {/* Projects section */}
      <section className="px-6 md:px-10 lg:px-16 my-48">
        <div className="flex items-center justify-between mb-12">
          <h2>Projects</h2>
          <Button variant="medium" color="tertiary" href="/projects">
            See all projects
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 xl:grid-cols-3">
          {projects
            .slice()
            .reverse()
            .map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
        </div>
      </section>
    </div>
  );
}
