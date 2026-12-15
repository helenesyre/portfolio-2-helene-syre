import { projects } from "@/app/data/projects";
import { Suspense } from "react";
import Breadcrumb from "@/app/_components/ui/Breadcrumbs";
import Image from "next/image";
import Button from "@/app/_components/ui/Button";
import { ExternalLink } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons/faGithub";
import ShareButton from "@/app/_components/ui/ShareButton";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div>
      <Suspense fallback={<p>Loading...</p>}>
        <ProjectContent params={params} />
      </Suspense>
    </div>
  );
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return notFound();
  }

  return (
    <section className="pt-6 md:pt-10 lg:pt-14">
      <div className="px-6 md:px-10 lg:px-16 mb-24">
        <div className="mb-12">
          <Breadcrumb />
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h1 className="mt-4 max-w-lg lg:max-w-2xl">{project.title}</h1>
            <ShareButton title={project.title} />
          </div>
        </div>
        <div>
          <Image
            src={project.image}
            alt={project.alt}
            width={800}
            height={600}
            loading="eager"
            className="w-full max-h-150 object-cover rounded-lg"
          />
          <p className="mt-4 text-center italic">
            {project.details?.imageCaption}
          </p>
        </div>
      </div>
      {/* Project details section */}
      <div className="bg-dark-gray-500 px-6 md:px-10 lg:px-16 py-16 flex flex-col xl:flex-row gap-16 justify-between">
        <div className="flex flex-col gap-8 max-w-lg w-full">
          {/* Project slogan */}
          <h2 className="text-3xl md:text-4xl">{project.details?.slogan}</h2>
          <div className="flex gap-4">
            {/* Project links */}
            {project.liveUrl && (
              <Button
                variant="medium"
                color="primary"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={20} strokeWidth={1.5} />
                Live Demo
              </Button>
            )}
            {project.gitHubUrl && (
              <Button
                variant="medium"
                color="primary"
                href={project.gitHubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faGithub} size="lg" />
                GitHub
              </Button>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-10 lg:gap-16 max-w-2xl">
          {/* Project detailed description */}
          <p className="lead-text font-semibold">
            {project.details?.detailedDescription}
          </p>
          {/* Project sections */}
          <div className="flex flex-col gap-8">
            {project.details?.sections?.map((section, index) => (
              <div key={index}>
                <h3 className="mb-4">{section.title}</h3>
                <p>{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
