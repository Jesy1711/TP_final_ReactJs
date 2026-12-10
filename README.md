# Médiathèque

Application de gestion de médiathèque développée avec React 19, TypeScript, Vite, React Router v7, TanStack Query, Zustand, React Hook Form, Zod et Tailwind CSS / shadcn/ui.

## Installation et démarrage

```bash
git clone https://github.com/Jesy1711/TP_final_ReactJs.git
cd TP_final_ReactJs
npm install
npm run db:reset
```

Lancer l'API et le serveur de développement dans deux terminaux :

```bash
# Terminal 1 (API sur le port 3001)
npm run api

# Terminal 2 (Front sur le port 5173)
npm run dev
```

Application accessible sur `http://localhost:5173`.

## Comptes de test

| E-mail | Mot de passe | Rôle |
| :--- | :--- | :--- |
| `lea@mediatheque.fr` | `lea` | Lectrice (3 emprunts en cours) |
| `tom@mediatheque.fr` | `tom` | Lecteur (2 emprunts en cours) |
| `admin@mediatheque.fr` | `admin` | Administratrice (accès à `/admin`) |

## Scripts

- `npm run dev` : serveur de développement Vite
- `npm run api` : API locale `json-server`
- `npm run db:reset` : réinitialise `db.json` depuis `db.seed.json`
- `npm run typecheck` : vérification TypeScript
- `npm run lint` : vérification linter
- `npm run build` : build de production

## Structure

```text
src/
├── app/       # Routeur, QueryClient, layout global
├── features/  # auth, books, loans, theme
├── shared/    # Client HTTP, utilitaires, composants UI
└── main.tsx   # Point d'entrée
```