import { Suspense } from "react";
import Link from "next/link";
import { Progress } from "@/components/Progress";
import { getProjects } from "@/lib/data";
import Loading from "./loading";

// Le titre s'affiche tout de suite ; la liste, lue sur le serveur,
// arrive dans le <Suspense> (le squelette s'affiche en attendant).
export default function ProjectsPage() {
  return (
    <section>
      <div className="page-header">
        <h1>Projets</h1>
        <Link href="/projects/new" className="button button--primary">
          + Nouveau projet
        </Link>
      </div>
      <Suspense fallback={<Loading />}>
        <ProjectList />
      </Suspense>
    </section>
  );
}

// Server Component async : les données sont lues sur le serveur
async function ProjectList() {
  const projects = await getProjects(); // pas de useEffect

  if (projects.length === 0) {
    return <p className="empty">Aucun projet pour l&apos;instant.</p>;
  }
  return (
    <ul className="project-grid">
      {projects.map((p) => {
        const done = p.tasks.filter((t) => t.status === "done");
        return (
          <li key={p.id}>
            <Link href={`/projects/${p.id}`} className="project-card">
              <h2>{p.name}</h2>
              <p className="muted">{p.description}</p>
              <p className="small">
                {done.length} / {p.tasks.length} tâche(s) terminée(s)
              </p>
              <Progress tasks={p.tasks} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
