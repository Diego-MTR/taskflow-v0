"use client"; // composant interactif : il est envoyé au navigateur

import { startTransition, useOptimistic, useState } from "react";
import { addTask, cycleTask, deleteTask } from "@/lib/actions";
import {
  nextStatus,
  STATUS_LABEL,
  type Priority,
  type Status,
  type Task,
} from "@/lib/types";
import { Progress } from "./Progress";
import { TaskForm } from "./TaskForm";

type Filter = "all" | Status;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "Toutes" },
  { value: "todo", label: "À faire" },
  { value: "doing", label: "En cours" },
  { value: "done", label: "Terminées" },
];

type Change =
  | { type: "add"; task: Task }
  | { type: "cycle"; id: string }
  | { type: "remove"; id: string };

// Applique un changement à la liste, avant même la réponse du serveur
function applyChange(tasks: Task[], change: Change): Task[] {
  switch (change.type) {
    case "add":
      return [...tasks, change.task];
    case "cycle":
      return tasks.map((t) =>
        t.id === change.id ? { ...t, status: nextStatus(t.status) } : t,
      );
    case "remove":
      return tasks.filter((t) => t.id !== change.id);
  }
}

type Props = { projectId: string; tasks: Task[] };

export function TaskBoard({ projectId, tasks }: Props) {
  const [filter, setFilter] = useState<Filter>("all");
  const [error, setError] = useState<string | null>(null);
  // useOptimistic : la liste affichée change tout de suite ; quand le serveur
  // renvoie la page à jour, elle est remplacée par les vraies données (prop tasks)
  const [optimisticTasks, applyOptimistic] = useOptimistic(tasks, applyChange);

  // Lance une Server Action dans une transition, avec la mise à jour optimiste
  function run(change: Change, action: () => Promise<void>, message: string) {
    setError(null);
    startTransition(async () => {
      applyOptimistic(change);
      try {
        await action();
      } catch {
        startTransition(() => setError(message));
      }
    });
  }

  function add(title: string, priority: Priority) {
    const task: Task = {
      id: `tmp-${Date.now()}`,
      projectId,
      title,
      status: "todo",
      priority,
    };
    run(
      { type: "add", task },
      () => addTask(projectId, title, priority),
      "La tâche n'a pas pu être ajoutée.",
    );
  }

  function cycle(id: string) {
    run({ type: "cycle", id }, () => cycleTask(id), "La tâche n'a pas pu être modifiée.");
  }

  function remove(id: string) {
    run({ type: "remove", id }, () => deleteTask(id), "La tâche n'a pas pu être supprimée.");
  }

  // Valeur dérivée : recalculée à chaque rendu, sans second état
  const visible =
    filter === "all"
      ? optimisticTasks
      : optimisticTasks.filter((t) => t.status === filter);

  return (
    <>
      <Progress tasks={optimisticTasks} />
      {error && (
        <p className="alert" role="alert">
          {error}
        </p>
      )}
      <article className="card">
        <header className="card__header">
          <h2>Tâches</h2>
          <div className="filters" role="group" aria-label="Filtrer les tâches">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </header>
        <TaskForm onAdd={add} />
        {visible.length === 0 ? (
          <p className="empty">Aucune tâche.</p>
        ) : (
          <ul className="tasks">
            {visible.map((t) => (
              <li key={t.id} className={`task task--${t.status}`}>
                <button
                  type="button"
                  className="task__status"
                  onClick={() => cycle(t.id)}
                  title="Passer au statut suivant"
                >
                  {STATUS_LABEL[t.status]}
                </button>
                <span className="task__title">{t.title}</span>
                <span className={`prio prio--${t.priority}`}>P{t.priority}</span>
                <button
                  type="button"
                  className="task__remove"
                  onClick={() => remove(t.id)}
                  aria-label={`Supprimer « ${t.title} »`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </article>
    </>
  );
}
