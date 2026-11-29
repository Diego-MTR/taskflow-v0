# TaskFlow v0 — TP1

Une liste de tâches typée en React + TypeScript (Vite), sans serveur.

## Installation et lancement

```bash
cd taskflow-v0
npm install
npm run dev     # http://localhost:5173
npm run build   # vérifier qu'il n'y a pas d'erreur avant de déployer
```

## Fonctionnalités

- Ajouter une tâche : champ contrôlé, bouton Ajouter désactivé si le champ est vide, message d'erreur au-delà de 80 caractères (`src/components/TaskForm.tsx`).
- Faire avancer le statut d'un clic : À faire → En cours → Terminé (`nextStatus` dans `src/types.tsx`).
- Supprimer une tâche avec le bouton ×.
- Filtrer : Toutes / À faire / En cours / Terminées (`src/components/FilterBar.tsx`, `aria-pressed` sur le bouton actif).
- Compteur « n restante(s) » calculé à partir de l'état.
- Carte « Mes tâches » réutilisable (`src/components/Card.tsx` : `title`, `actions`, `children`).
- État dans `src/App.tsx` (`tasks`, `filter`), modifié sans mutation (`setTasks(prev => …)`).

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
