# TaskFlow multi-pages — TP3

TaskFlow en plusieurs pages (React Router), avec les projets et les tâches stockés dans une API REST (json-server).

## Installation et lancement

```bash
cd taskflow-v0
npm install
npm run dev        # API http://localhost:3001 + site http://localhost:5173
npm run reset-db   # remettre les données de départ (db.seed.json → db.json)
npm run build      # vérifier qu'il n'y a pas d'erreur avant de déployer
```

En ligne, l'adresse de l'API est donnée par la variable `VITE_API_URL` (projet Vercel) ; sans elle, le site utilise `http://localhost:3001`.

## Fonctionnalités

| Adresse | Page | Rôle |
|---------|------|------|
| `/` | `src/pages/ProjectsPage.tsx` | Liste des projets (cartes-liens) avec le nombre de tâches terminées ; chargement et message d'erreur si l'API ne répond pas |
| `/projects/:id` | `src/pages/ProjectPage.tsx` | Projet et ses tâches : ajouter (POST), faire avancer (PATCH), supprimer (DELETE) |
| `/projects/new` | `src/pages/NewProjectPage.tsx` | Formulaire validé (nom d'au moins 3 caractères), création puis ouverture de la page du projet |
| `/about` | `src/pages/AboutPage.tsx` | À propos |
| autre | `src/pages/NotFoundPage.tsx` | Page 404, aussi pour un projet inexistant |

- `src/api.ts` : une fonction `request()` commune et une fonction par opération ; `ApiError` garde le code HTTP.
- `src/components/Layout.tsx` : barre de navigation (`NavLink`) commune à toutes les pages et `<Outlet />`.
- `vercel.json` : renvoie toutes les adresses vers `index.html`, pour que F5 fonctionne sur `/projects/...`.
- Bonus : renommer un projet, supprimer un projet et ses tâches, barre de progression par projet.
- Toujours des TP1 et TP2 : filtres, priorité, thème clair / sombre.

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
