# Lambda — Automatizaciones de IA a medida

Landing page de **Lambda**, agencia de inteligencia artificial que diseña, construye e integra automatizaciones a medida para empresas.

🔗 **Landing en vivo:** [demo-frontend-topaz.vercel.app](https://demo-frontend-topaz.vercel.app/)

## Vista previa

![Hero de la landing de Lambda](docs/screenshots/hero.png)

<details>
<summary>Ver la landing completa</summary>

![Landing completa de Lambda](docs/screenshots/full.png)

</details>

## Stack

- **Frontend**: [Next.js](https://nextjs.org/) (React) + TypeScript + Tailwind CSS — `frontend/`
- **Backend**: [Fastify](https://fastify.dev/) — `backend/`
- **Base de datos**: PostgreSQL vía [Prisma](https://www.prisma.io/) — `backend/prisma/`
- **Monorepo**: npm workspaces

## Estructura

```
/
├── frontend/            # Landing en Next.js
│   ├── app/             # App Router (layout, page, estilos)
│   └── components/      # Secciones de la landing (Hero, Features, FAQ, ...)
├── backend/              # API en Fastify
│   └── prisma/           # schema.prisma
├── docs/screenshots/      # Imágenes usadas en este README
└── package.json           # Raíz del monorepo (workspaces)
```

## Cómo correrlo en local

```bash
npm install

npm run dev --workspace=frontend   # http://localhost:3000
npm run dev --workspace=backend    # http://localhost:3001
```

## Imágenes por reemplazar

Todos los huecos de imagen de la landing (mockup del producto, avatares de testimonios, logos de prensa, capturas de las automatizaciones) están marcados con el componente `ImagePlaceholder` en `frontend/components/`. Sustitúyelos por tus propias imágenes cuando las tengas.