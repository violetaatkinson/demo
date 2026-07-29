# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

This is a **new project**. No code has been scaffolded yet — the sections below describe the intended stack and structure, agreed with the project owner, that should be used when initializing and building out the repo. Update this file as real commands, directories, and conventions replace these placeholders.

## Stack

- **Frontend**: Next.js (React), in `frontend/`
- **Backend**: Fastify API server, in `backend/`
- **Database**: PostgreSQL, accessed via Prisma ORM (schema and migrations live in `backend/prisma/`)
- **Repo layout**: monorepo using npm workspaces (single root `package.json` with `frontend` and `backend` as workspaces)
- **Package manager**: npm

## Planned directory structure

```
/
├── frontend/        # Next.js app (UI, routes, components)
├── backend/         # Fastify API server
│   └── prisma/      # schema.prisma + migrations
├── package.json      # root, defines npm workspaces
└── CLAUDE.md
```

## Commands (once scaffolded)

From the repo root, using npm workspaces:

```bash
npm install                              # install all workspace dependencies

npm run dev --workspace=frontend         # run Next.js dev server
npm run dev --workspace=backend          # run Fastify dev server

npm run build --workspace=frontend       # build frontend for production
npm run build --workspace=backend        # build backend for production

npx prisma migrate dev --schema=backend/prisma/schema.prisma   # run/create a migration
npx prisma generate --schema=backend/prisma/schema.prisma      # regenerate Prisma client
npx prisma studio --schema=backend/prisma/schema.prisma        # inspect DB data
```

Adjust these once actual `package.json` scripts exist — the exact script names (`dev`, `build`, `test`, etc.) should be confirmed rather than assumed.

## Architecture notes

- Frontend and backend are separate deployables in one repo; the frontend calls the backend over HTTP rather than sharing server-side code directly.
- Prisma is the single source of truth for the database schema — schema changes go through `prisma/schema.prisma` and a generated migration, never manual SQL against the dev/prod database.
- Keep shared types/contracts between frontend and backend in mind as the API surface grows — decide early whether to share a types package across workspaces or keep them independently defined.