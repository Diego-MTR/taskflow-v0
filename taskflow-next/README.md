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
| `/` | `src/app/page.tsx` | Liste des projets, lue sur le serveur (`await getProjects()`), avec les tâches terminées, une barre de progression et le bouton « + Nouveau projet » |
| `/projects/new` | `src/app/projects/new/page.tsx` | Formulaire Nouveau projet (validation à la sortie du champ, compteur 200 caractères), puis redirection vers le projet créé |
| `/projects/[id]` | `src/app/projects/[id]/page.tsx` | Page d'un projet (`await params`, `notFound()` si le projet n'existe pas) : renommer, supprimer le projet, gérer ses tâches |
| `/about` | `src/app/about/page.tsx` | Page À propos, avec son propre titre d'onglet (`metadata`) |
| — | `src/app/loading.tsx` | Squelette affiché pendant le chargement |
| — | `src/app/not-found.tsx` | Page 404 (adresse inconnue ou projet inexistant) |

- `src/lib/data.ts` lit `db.json` côté serveur uniquement (un `wait(600)` simule une base de données). Les pages l'appellent dans un `<Suspense>` : le squelette s'affiche tout de suite, les données arrivent ensuite.
- `src/components/TaskBoard.tsx` (composant client, `"use client"`) : filtres Toutes / À faire / En cours / Terminées, et, comme au TP3, ajout d'une tâche, changement de statut au clic (À faire → En cours → Terminé) et suppression.
- Mode clair / sombre comme au TP2/TP3 : `src/context/ThemeContext.tsx` (contexte + `useTheme`) et `src/components/ThemeToggle.tsx`, même clé `taskflow-theme` dans le `localStorage`. Un petit script dans `layout.tsx` applique le thème avant l'affichage (pas de flash blanc au rechargement).
- Barre de navigation avec le lien actif mis en évidence (`src/components/NavLink.tsx`, équivalent du `NavLink` de React Router).
- `src/lib/actions.ts` : les Server Actions (`createProject`, `renameProject`, `deleteProject`, `addTask`, `cycleTask`, `deleteTask`) qui modifient les données sur le serveur, puis `refresh()` pour renvoyer la page à jour. `useOptimistic` affiche le changement immédiatement, sans attendre la réponse.
- Persistance : en local (`npm run dev`), les modifications sont écrites dans `db.json`. En ligne (Vercel), le disque est en lecture seule : les modifications restent en mémoire et repartent de `db.json` au redémarrage du serveur (comme l'API gratuite sur Render au TP3).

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
