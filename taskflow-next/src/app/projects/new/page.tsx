import type { Metadata } from "next";
import { NewProjectForm } from "@/components/NewProjectForm";

// Le dossier « new » (adresse fixe) passe avant le dossier [id] (variable)
export const metadata: Metadata = { title: "Nouveau projet · TaskFlow" };

export default function NewProjectPage() {
  return (
    <section>
      <h1>Nouveau projet</h1>
      <NewProjectForm />
    </section>
  );
}
