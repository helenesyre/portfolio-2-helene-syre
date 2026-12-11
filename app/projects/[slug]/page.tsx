import { projects } from "@/app/data/projects";
import { Suspense } from "react";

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
    return <p>Project not found</p>;
  }

  return (
    <section className="px-16 py-14">
      <h1>{project.title}</h1>
      <p>{project.description}</p>
    </section>
  );
}
