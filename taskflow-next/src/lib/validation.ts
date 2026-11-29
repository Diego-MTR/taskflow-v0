// Validation d'un projet : une fonction pure, utilisée par le formulaire
// (navigateur) ET par la Server Action (serveur), comme au TP3.
export type ProjectValues = { name: string; description: string };
export type ProjectErrors = Partial<Record<keyof ProjectValues, string>>;

export function validateProject(values: ProjectValues): ProjectErrors {
  const errors: ProjectErrors = {};
  if (values.name.trim().length < 3) errors.name = "Le nom doit contenir au moins 3 caractères.";
  if (values.description.length > 200) errors.description = "200 caractères maximum.";
  return errors;
}
