"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  findTask,
  insertProject,
  insertTask,
  patchProject,
  patchTask,
  removeProject,
  removeTask,
} from "./data";
import { nextStatus, type Priority } from "./types";
import { validateProject, type ProjectErrors, type ProjectValues } from "./validation";

// Server Actions : appelées depuis le navigateur, exécutées sur le serveur.
// Après chaque écriture, refresh() demande au serveur de rendre à nouveau
// la page affichée : le navigateur reçoit les données à jour.

// ---- Projets

// Le serveur valide à nouveau : on ne fait jamais confiance au navigateur
export async function createProject(values: ProjectValues): Promise<ProjectErrors> {
  const errors = validateProject(values);
  if (Object.keys(errors).length > 0) return errors;
  const project = await insertProject({
    name: values.name.trim(),
    description: values.description.trim(),
  });
  redirect(`/projects/${project.id}`); // vers le nouveau projet
}

export async function renameProject(id: string, name: string) {
  if (name.trim().length < 3) return;
  await patchProject(id, { name: name.trim() });
  refresh();
}

export async function deleteProject(id: string) {
  await removeProject(id);
  redirect("/"); // retour à la liste des projets
}

// ---- Tâches

export async function addTask(projectId: string, title: string, priority: Priority) {
  const clean = title.trim();
  if (!clean || clean.length > 80) return;
  await insertTask({ projectId, title: clean, status: "todo", priority });
  refresh();
}

export async function cycleTask(id: string) {
  const task = findTask(id);
  if (!task) return;
  await patchTask(id, { status: nextStatus(task.status) });
  refresh();
}

export async function deleteTask(id: string) {
  await removeTask(id);
  refresh();
}
