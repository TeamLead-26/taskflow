A team task management web app built with React, TypeScript, Vite and Tailwind CSS.

## Run the project locally

1. Clone the repository and open the folder: `git clone https://github.com/TeamLead-26/taskflow.git` then `cd taskflow`
2. Install Node.js 20.19+ or 22.12+ (required by Vite).
3. Install the exact dependency versions: `npm ci`
4. Start the dev server: `npm run dev`

Other scripts: `npm run build`, `npm run lint`, `npm run preview`.

## Getting started

```bash
npm install
npm run dev
```

Requires Node.js 20.19+ or 22.12+ (a Vite requirement).

## Project structure

- `src/components`: reusable UI pieces (e.g. TaskCard.tsx)
- `src/pages`: full screens (e.g. LoginPage.tsx)
- `src/types`: TypeScript types (e.g. task.ts)

## Conventions

- Components and pages: PascalCase (LoginPage.tsx)
- Folders: lowercase
- Branches: type/short-description (feature/login-page)
- Commits: type: message (chore:, feat:, fix:)
