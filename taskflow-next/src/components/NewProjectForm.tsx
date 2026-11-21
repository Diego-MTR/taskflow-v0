"use client";

import { useState, useTransition, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { createProject } from "@/lib/actions";
import { validateProject, type ProjectErrors, type ProjectValues } from "@/lib/validation";

// Repris du TP3 : formulaire « Nouveau projet ». L'envoi passe par une
// Server Action, qui redirige vers le projet créé.
export function NewProjectForm() {
  const [values, setValues] = useState<ProjectValues>({ name: "", description: "" });
  const [submitted, setSubmitted] = useState(false); // déjà envoyé ?
  const [touched, setTouched] = useState<Partial<Record<keyof ProjectValues, boolean>>>({}); // champ déjà quitté ?
  const [serverErrors, setServerErrors] = useState<ProjectErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();
  const errors = { ...serverErrors, ...validateProject(values) }; // valeur dérivée
  // Erreur affichée dès qu'on quitte le champ, ou après un premier envoi
  const showError = (field: keyof ProjectValues) => (submitted || !!touched[field]) && !!errors[field];

  // Un seul gestionnaire pour tous les champs (attribut name)
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setServerErrors({});
  }

  function handleBlur(e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(validateProject(values)).length > 0) return; // invalide
    setServerError(null);
    startSaving(async () => {
      try {
        // En cas de succès, le serveur redirige vers /projects/<id>
        const result = await createProject(values);
        startSaving(() => setServerErrors(result));
      } catch {
        startSaving(() => setServerError("La création a échoué. Réessayez."));
      }
    });
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Nom du projet</label>
        <input
          id="name"
          name="name"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showError("name")}
          aria-describedby="name-error"
        />
        {showError("name") && (
          <p id="name-error" className="error">
            {errors.name}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={values.description}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showError("description")}
          aria-describedby="description-count description-error"
        />
        <p id="description-count" className="small muted">
          {values.description.length} / 200
        </p>
        {showError("description") && (
          <p id="description-error" className="error">
            {errors.description}
          </p>
        )}
      </div>
      {serverError && (
        <p className="alert" role="alert">
          {serverError}
        </p>
      )}
      <button type="submit" className="button--primary" disabled={saving}>
        {saving ? "Création…" : "Créer le projet"}
      </button>
    </form>
  );
}
