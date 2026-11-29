# TaskFlow v1 — TP2

TaskFlow avec les hooks : persistance, titre d'onglet, focus, priorité, minuteur et thème clair / sombre.

## Installation et lancement

```bash
cd taskflow-v0
npm install
npm run dev     # http://localhost:5173
npm run build   # vérifier qu'il n'y a pas d'erreur avant de déployer
```

## Fonctionnalités

- Tâches sauvegardées dans le `localStorage` (clé `taskflow-tasks`) avec le hook `useLocalStorage` (`src/hooks/useLocalStorage.ts`) : elles sont toujours là après F5.
- Titre de l'onglet « (n) TaskFlow » mis à jour par un `useEffect` (`src/App.tsx`).
- Curseur placé dans le champ à l'ouverture et après chaque ajout (`useRef` dans `src/components/TaskForm.tsx`).
- Priorité Haute / Moyenne / Basse choisie à l'ajout, badge P1 / P2 / P3 sur chaque tâche.
- Minuteur de concentration 25:00, Démarrer / Pause, Réinitialiser (`src/components/FocusTimer.tsx`, `setInterval` dans un effet et `clearInterval` dans le nettoyage).
- Thème clair / sombre mémorisé (`src/context/ThemeContext.tsx`, `src/components/ThemeToggle.tsx`).
- Bonus : recherche de tâches par titre et bouton « Tout effacer » avec confirmation.
- Toujours du TP1 : ajout (erreur au-delà de 80 caractères), statut au clic, suppression, filtres, compteur.

## Démo en ligne

| TP | Branche | Site |
|-----|---------|------|
| TP1 | `tp1` | https://taskflow-tp1-diego.vercel.app |
| TP2 | `tp2` | https://taskflow-tp2-diego.vercel.app |
| TP3 | `tp3` | https://taskflow-tp3-diego.vercel.app |
| TP4 | `tp4` | https://taskflow-tp4-diego.vercel.app |

API du TP3 (json-server sur Render) : https://taskflow-api-diego.onrender.com/projects

L'API gratuite de Render s'endort après 15 minutes sans visite : au premier chargement du TP3, compter environ une minute.

## Répartition du travail

Projet réalisé seul : Diego Montorier.
