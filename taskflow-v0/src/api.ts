import type { NewProject, NewTask, Project, ProjectWithTasks, Task } from "./types";

// Adresse de l'API : VITE_API_URL en ligne, sinon json-server local
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

// Erreur qui conserve le code HTTP (404, 500…)
export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// Commune à tous les appels : requête, vérification, JSON
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(API_URL + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) {
    throw new ApiError(response.status, `Erreur ${response.status} sur ${path}`);
  }
  return (await response.json()) as T;
}

// Une fonction par opération : aucune URL dans les composants
export const api = {
  getProjects: () => request<ProjectWithTasks[]>("/projects?_embed=tasks"),
  getProject: (id: string) => request<Project>(`/projects/${id}`),
  createProject: (data: NewProject) =>
    request<Project>("/projects", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateProject: (id: string, changes: Partial<NewProject>) =>
    request<Project>(`/projects/${id}`, {
      method: "PATCH",
      body: JSON.stringify(changes),
    }),
  // _dependent=tasks : json-server supprime aussi les tâches du projet
  deleteProject: (id: string) =>
    request<Project>(`/projects/${id}?_dependent=tasks`, { method: "DELETE" }),
  getTasks: (projectId: string) => request<Task[]>(`/tasks?projectId=${projectId}`),
  createTask: (data: NewTask) =>
    request<Task>("/tasks", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateTask: (id: string, changes: Partial<Task>) =>
    request<Task>(`/tasks/${id}`, {
      method: "PATCH",
      body: JSON.stringify(changes),
    }),
  deleteTask: (id: string) => request<Task>(`/tasks/${id}`, { method: "DELETE" }),
};
