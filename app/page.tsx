import { projects } from "./data/projects";
import ProjectCard from "./_components/cards/ProjectCard";
import Button from "./_components/ui/Button";
import Header from "./_components/header/Header";
import ServicesList from "./_components/ui/ServicesList";
import ContactCards from "./_components/cards/ContactCards";
import ContactForm from "./_components/forms/ContactForm";

export default function Home() {
  return (
    <div>
      <Header />
      {/* Services section */}
      <ServicesList />
      {/* Projects section */}
      <section
        id="projects"
        className="scroll-mt-10 md:scroll-mt-24 px-6 md:px-10 lg:px-16 my-48"
      >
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
      {/* Contact section */}
      <section className="flex flex-col xl:flex-row gap-10 px-6 md:px-10 lg:px-16 pt-6 md:pt-10 lg:pt-14 pb-32">
        <div className="flex flex-col gap-6 justify-between flex-1">
          <div>
            <h2 className="mb-6">Let&apos;s Talk</h2>
            <p className="mb-8">
              Have some big idea or brand to develop and need help? Then reach
              out! I would love to hear about your project and provide help.
            </p>
          </div>
          <ContactCards />
        </div>
        <ContactForm />
      </section>
    </div>
  );
}
