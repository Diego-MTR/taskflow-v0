import { useEffect, useRef, useState, type FormEvent } from "react";

type Props = {
  initialName: string;
  onSave: (name: string) => Promise<void>;
  onCancel: () => void;
};

// Bonus : formulaire de renommage d'un projet
export function RenameProjectForm({ initialName, onSave, onCancel }: Props) {
  const [name, setName] = useState(initialName);
  const [saving, setSaving] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  // Même règle que la création : au moins 3 caractères
  const error = name.trim().length < 3 ? "Le nom doit contenir au moins 3 caractères." : null;

  useEffect(() => {
    inputRef.current?.select();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (error) return;
    setSaving(true);
    await onSave(name.trim());
    setSaving(false);
  }

  return (
    <form className="rename" onSubmit={handleSubmit}>
      <label htmlFor="rename" className="sr-only">
        Nouveau nom du projet
      </label>
      <input
        id="rename"
        ref={inputRef}
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && onCancel()}
        aria-invalid={!!error}
        aria-describedby="rename-error"
      />
      <button type="submit" className="button--primary" disabled={!!error || saving}>
        {saving ? "Enregistrement…" : "Enregistrer"}
      </button>
      <button type="button" onClick={onCancel}>
        Annuler
      </button>
      {error && (
        <p id="rename-error" className="error">
          {error}
        </p>
      )}
    </form>
  );
}
