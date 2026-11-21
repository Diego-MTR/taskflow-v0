"use server";

import { refresh } from "next/cache";
import { findTask, insertTask, patchTask, removeTask } from "./data";
import { nextStatus, type Priority } from "./types";

// Server Actions : appelées depuis le navigateur, exécutées sur le serveur.
// Après chaque écriture, refresh() demande au serveur de rendre à nouveau
// la page affichée : le navigateur reçoit les données à jour.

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
