# TaskFlow — version Next.js

Le TaskFlow du TP3 refait avec Next.js (App Router) : mêmes styles, mêmes données, sans React Router, sans json-server et sans `useEffect`.

## Installation et lancement

```bash
cd taskflow-next
npm install
npm run dev     # http://localhost:3000
npm run build   # vérifier qu'il n'y a pas d'erreur avant de déployer
```

## Fonctionnalités

| Adresse | Fichier | Rôle |
|---------|---------|------|
| `/` | `src/app/page.tsx` | Liste des projets, lue sur le serveur (`await getProjects()`), avec les tâches terminées et une barre de progression |
| `/projects/[id]` | `src/app/projects/[id]/page.tsx` | Page d'un projet (`await params`, `notFound()` si le projet n'existe pas) |
| `/about` | `src/app/about/page.tsx` | Page À propos, avec son propre titre d'onglet (`metadata`) |
| — | `src/app/loading.tsx` | Squelette affiché pendant le chargement |
| — | `src/app/not-found.tsx` | Page 404 (adresse inconnue ou projet inexistant) |

- `src/lib/data.ts` lit `db.json` côté serveur uniquement (un `wait(600)` simule une base de données).
- `src/components/TaskBoard.tsx` est le seul composant client (`"use client"`) : les filtres Toutes / À faire / En cours / Terminées.

## Démo en ligne

Site : _à compléter après `vercel deploy --prod`_
