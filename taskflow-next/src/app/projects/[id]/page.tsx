import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectHeader } from "@/components/ProjectHeader";
import { TaskBoard } from "@/components/TaskBoard";
import { getProject } from "@/lib/data";
import Loading from "../../loading";

type Props = { params: Promise<{ id: string }> };

// Dossier [id] : une page pour chaque projet (/projects/app-bde…).
// La page reste synchrone : le lien de retour s'affiche tout de suite, et la
// partie qui dépend de l'adresse (params) est rendue dans un <Suspense>.
export default function ProjectPage({ params }: Props) {
  return (
    <section>
      <Link href="/" className="small">
        ← Tous les projets
      </Link>
      <Suspense fallback={<Loading />}>
        <ProjectDetails params={params} />
      </Suspense>
    </section>
  );
}

async function ProjectDetails({ params }: Props) {
  const { id } = await params; // la partie variable de l'adresse
  const project = await getProject(id);
  if (!project) notFound(); // affiche app/not-found.tsx

  return (
    <>
      <ProjectHeader id={project.id} name={project.name} taskCount={project.tasks.length} />
      <p className="muted">{project.description}</p>
      <TaskBoard projectId={project.id} tasks={project.tasks} />
    </>
  );
}
