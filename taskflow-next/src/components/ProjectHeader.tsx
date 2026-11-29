"use client";

import { startTransition, useOptimistic, useState } from "react";
import { deleteProject, renameProject } from "@/lib/actions";
import { RenameProjectForm } from "./RenameProjectForm";

type Props = { id: string; name: string; taskCount: number };

// Repris du TP3 (bonus) : titre du projet, Renommer et Supprimer le projet
export function ProjectHeader({ id, name, taskCount }: Props) {
  const [renaming, setRenaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Le nouveau nom s'affiche tout de suite, avant la réponse du serveur
  const [optimisticName, setOptimisticName] = useOptimistic(name);

  function rename(newName: string) {
    setRenaming(false);
    setError(null);
    startTransition(async () => {
      setOptimisticName(newName);
      try {
        await renameProject(id, newName);
      } catch {
        startTransition(() => setError("Le projet n'a pas pu être renommé."));
      }
    });
  }

  // Supprimer le projet et ses tâches, après confirmation
  function remove() {
    if (!window.confirm(`Supprimer le projet « ${optimisticName} » et ses ${taskCount} tâche(s) ?`)) return;
    setError(null);
    startTransition(async () => {
      try {
        await deleteProject(id); // le serveur redirige vers la liste des projets
      } catch {
        startTransition(() => setError("Le projet n'a pas pu être supprimé."));
      }
    });
  }

  return (
    <>
      {renaming ? (
        <RenameProjectForm
          initialName={optimisticName}
          onSave={rename}
          onCancel={() => setRenaming(false)}
        />
      ) : (
        <div className="page-header">
          <h1>{optimisticName}</h1>
          <div className="page-actions">
            <button type="button" onClick={() => setRenaming(true)}>
              Renommer
            </button>
            <button type="button" className="danger" onClick={remove}>
              Supprimer le projet
            </button>
          </div>
        </div>
      )}
      {error && (
        <p className="alert" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
