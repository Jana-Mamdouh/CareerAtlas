# CareerAtlas — Personal Job Search Tracker

CareerAtlas is a responsive Angular portfolio project for managing job-search opportunities, interviews, and application progress in a single workspace.

![Angular](https://img.shields.io/badge/Angular-20-DD0031?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Build](https://img.shields.io/badge/Architecture-Standalone-5146D8)

## Preview

![CareerAtlas dashboard](docs/dashboard.png)

## Features

- **Overview** — live application statistics, a six-week activity chart, pipeline status, recent applications, and upcoming interviews.
- **Applications** — create, edit, delete, search and filter records; change status and visit saved job links.
- **Pipeline** — a five-stage Kanban board with drag-and-drop and keyboard/mobile-friendly stage selectors.
- **Interviews** — interactive monthly calendar, selected-day agenda, upcoming appointments, and unscheduled interviews.
- **Insights** — derived stage, source, and work-mode distributions; CSV report with spreadsheet formula protection.
- **Persistence** — browser localStorage, workspace reset/clear, and fictional demo data.
- **Responsive UI** — original dashboard design, mobile navigation, accessible labels, focus states and empty-state handling.

## Run locally

Requires **Node.js 22.18+ or Node.js 24 LTS** and npm.

```bash
npm ci
npm start
```

Open [http://localhost:4200](http://localhost:4200). No API keys or database setup are needed.

## Build and test

```bash
npm test
npm run build
```

The production SPA is generated in `dist/careeratlas/browser`. Unit tests cover the model functions. The GitHub Actions workflow runs the tests and production build on push and pull request.

## Architecture

```text
src/app/
├── core/
│   ├── model.ts               # Typed records and pure analytics/utilities
│   └── application.store.ts   # Signal-based state and persistence
├── pages/                     # Lazy-loaded standalone route components
├── shared/                    # Reusable editor, icons, status and avatar components
├── app.config.ts              # Angular providers and hash-routing
└── app.routes.ts              # Feature routing
tests/                         # Node test runner, pure TypeScript utilities
.github/workflows/             # CI and optional GitHub Pages deployment
```

Angular standalone components, signals/computed state, dependency injection, reactive forms, router, TypeScript strict compiler checks, native drag-and-drop and responsive CSS.

## GitHub Pages

1. Create an empty repository and push the **contents** of this project folder, including the hidden `.github` folder and `.gitignore`.
2. In repository **Settings → Pages**, select **GitHub Actions** as the source.
3. In **Actions**, run **Deploy to GitHub Pages** manually.
4. Open the URL shown in the workflow deployment output. Hash routing and a relative base href support repository subpaths.

Alternatively, use `npm run build:pages` to build a static deployment locally. Do not upload `node_modules`, `dist` or `.angular` to source control.

## Data and scope

CareerAtlas is a frontend-only prototype. It begins with fictional sample applications relative to the current date. Records persist only in the current browser/origin; there is no server, authentication, job marketplace, real employer integration, cloud synchronization or historical event log. Stage percentages are current record shares rather than conversion rates. Interviews use local time. Use workspace settings to clear demo records or restore the sample data. Export CSV before deleting records or browser data.

## Portfolio notes

Use the repository description: **CareerAtlas — Responsive Angular job application tracker with Kanban, interview calendar, signals and analytics.**

Add the deployed Pages URL in the repository's About section. Include the dashboard screenshot, a short workflow recording, and the link to the source in your portfolio.
