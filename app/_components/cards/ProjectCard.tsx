import Image from "next/image";
import type { Project } from "../../_lib/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import Tag from "../ui/Tags";
import Button from "../ui/Button";
import Link from "next/dist/client/link";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="flex flex-col gap-10 group">
      {project.image && (
        <Link
          href={`/projects/${project.slug}`}
          className="relative w-full aspect-3/2 overflow-hidden rounded-lg"
        >
          <Image
            src={project.image}
            alt={project.alt}
            fill
            loading="eager"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover group-hover:scale-105 transition-all ease-in duration-200"
          />
          {project.tags && (
            <ul className="absolute top-3 right-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag.label}>
                  <Tag variant="medium" color={tag.color}>
                    {tag.label}
                  </Tag>
                </li>
              ))}
            </ul>
          )}
        </Link>
      )}
      <div>
        <div className="mb-6">
          <h2>{project.title}</h2>
          <p className="mb-4 text-xl text-bluebell-500">{project.subtitle}</p>
          <p>{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button
            variant="medium"
            icon={true}
            color="primary"
            href={project.gitHubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon
              icon={faGithub}
              size="lg"
              aria-label="GitHub repository"
            />
          </Button>
          <Button
            variant="medium"
            color="primary"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live demo
          </Button>
          <Button
            variant="medium"
            color="primary"
            href={`/projects/${project.slug}`}
          >
            Read more
          </Button>
        </div>
      </div>
    </div>
  );
}
