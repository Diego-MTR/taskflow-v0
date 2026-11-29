import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { api } from "../api";
import { ErrorMessage } from "../components/ErrorMessage";

type FormValues = { name: string; description: string };
type FormErrors = Partial<Record<keyof FormValues, string>>;

// Validation : une fonction pure, facile à tester
function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 3) errors.name = "Le nom doit contenir au moins 3 caractères.";
  if (values.description.length > 200) errors.description = "200 caractères maximum.";
  return errors;
}

export function NewProjectPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState<FormValues>({ name: "", description: "" });
  const [submitted, setSubmitted] = useState(false); // déjà envoyé ?
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({}); // champ déjà quitté ?
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const errors = validate(values); // valeur dérivée
  // Erreur affichée dès qu'on quitte le champ, ou après un premier envoi
  const showError = (field: keyof FormValues) => (submitted || !!touched[field]) && !!errors[field];

  // Un seul gestionnaire pour tous les champs (attribut name)
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return; // invalide
    setSaving(true);
    setServerError(null);
    try {
      const project = await api.createProject({
        name: values.name.trim(),
        description: values.description.trim(),
      });
      navigate(`/projects/${project.id}`); // vers le projet
    } catch {
      setServerError("La création a échoué. L'API est-elle démarrée ?");
      setSaving(false);
    }
  }

  return (
    <section>
      <h1>Nouveau projet</h1>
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
        {serverError && <ErrorMessage message={serverError} />}
        <button type="submit" className="button--primary" disabled={saving}>
          {saving ? "Création…" : "Créer le projet"}
        </button>
      </form>
    </section>
  );
}
