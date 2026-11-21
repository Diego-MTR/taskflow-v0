import "server-only";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import db from "../../db.json";
import type { Project, ProjectWithTasks, Task } from "./types";

// Ce fichier n'est utilisé QUE côté serveur (composants serveur et
// Server Actions) : les données ne passent jamais par une API publique.
// Dans un vrai projet : une base de données (PostgreSQL…).
const store: { projects: Project[]; tasks: Task[] } = {
  projects: db.projects,
  tasks: db.tasks as Task[],
};

// Simule le temps de réponse d'une base de données
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Lectures sans cache : chaque affichage lit les données à jour. Les pages
// les appellent dans un <Suspense> : le squelette s'affiche tout de suite.
export async function getProjects(): Promise<ProjectWithTasks[]> {
  await wait(600);
  return store.projects.map((p) => ({
    ...p,
    tasks: store.tasks.filter((t) => t.projectId === p.id),
  }));
}

export async function getProject(
  id: string,
): Promise<ProjectWithTasks | null> {
  await wait(600);
  const project = store.projects.find((p) => p.id === id);
  if (!project) return null;
  return { ...project, tasks: store.tasks.filter((t) => t.projectId === id) };
}

// Lecture directe, sans attente : utilisée par les Server Actions
export function findTask(id: string): Task | undefined {
  return store.tasks.find((t) => t.id === id);
}

// ---- Écritures : appelées uniquement par les Server Actions (lib/actions.ts)

// Identifiant lisible tiré du nom : « Refonte site ESIEE-IT » → refonte-site-esiee-it
function makeProjectId(name: string): string {
  const base =
    name
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "") // retire les accents
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "projet";
  const taken = (id: string) => id === "new" || store.projects.some((p) => p.id === id);
  let id = base;
  for (let n = 2; taken(id); n++) id = `${base}-${n}`;
  return id;
}

export async function insertProject(data: Omit<Project, "id">): Promise<Project> {
  const created = { id: makeProjectId(data.name), ...data };
  store.projects = [...store.projects, created];
  await save();
  return created;
}

export async function patchProject(
  id: string,
  changes: Partial<Omit<Project, "id">>,
): Promise<Project | null> {
  const project = store.projects.find((p) => p.id === id);
  if (!project) return null;
  const updated = { ...project, ...changes };
  store.projects = store.projects.map((p) => (p.id === id ? updated : p));
  await save();
  return updated;
}

// Supprime le projet ET ses tâches (comme _dependent=tasks au TP3)
export async function removeProject(id: string): Promise<void> {
  store.projects = store.projects.filter((p) => p.id !== id);
  store.tasks = store.tasks.filter((t) => t.projectId !== id);
  await save();
}

export async function insertTask(task: Omit<Task, "id">): Promise<Task> {
  const created = { ...task, id: crypto.randomUUID().slice(0, 8) };
  store.tasks = [...store.tasks, created];
  await save();
  return created;
}

export async function patchTask(
  id: string,
  changes: Partial<Omit<Task, "id">>,
): Promise<Task | null> {
  const task = store.tasks.find((t) => t.id === id);
  if (!task) return null;
  const updated = { ...task, ...changes };
  store.tasks = store.tasks.map((t) => (t.id === id ? updated : t));
  await save();
  return updated;
}

export async function removeTask(id: string): Promise<void> {
  store.tasks = store.tasks.filter((t) => t.id !== id);
  await save();
}

// En local, on réécrit db.json (comme json-server au TP3).
// En ligne (Vercel), le disque est en lecture seule : les données restent
// en mémoire et repartent de db.json au redémarrage du serveur.
async function save() {
  if (process.env.NODE_ENV !== "development") return;
  const file = path.join(process.cwd(), "db.json");
  await writeFile(file, JSON.stringify(store, null, 2) + "\n");
}
