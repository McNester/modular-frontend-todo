# Modular Front

A small project management app built to show a modular frontend architecture in React.

Features: sign in and profile, dashboard with a chart, tasks, notifications and settings.
Data comes from a mock REST API that runs in the browser, so no backend is needed.

## Requirements

- Node.js 20 or newer
- npm

## Install and run

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

Sign in with username `demo` and password `demo`.

Other commands:

```bash
npm run build    # type check and production build
npm run preview  # serve the production build
npm run lint     # run the linter
```

## Tech stack

- React 19 + TypeScript
- Vite
- Context API and `useReducer` for global state
- Plain CSS

## Project structure

```
src/
  app/                 composition root: providers, layout, page switching
  core/api/            data access: API client and mock server
  shared/
    components/        reusable UI (Page, Loader, ErrorMessage)
    hooks/             reusable hooks (useAsync)
  features/
    auth/              sign in, profile, AuthContext
    dashboard/         statistics and bar chart
    tasks/             task list, create and update tasks
    notifications/     NotificationsContext, notification list
    settings/          SettingsContext, API behaviour settings
```

Each feature folder has:

- `*Api.ts` - data access for the feature
- `*Context.ts` / `*Provider.tsx` - global state (only when the feature needs it)
- `use*.ts` - business logic hook (when needed)
- `*Page.tsx` - container component: gets data and handles events
- other `.tsx` files - presentational components that only render props
- `index.ts` - the public API of the feature. Other code imports only from here.

## Demo

1. Sign in with `demo` / `demo`.
2. Dashboard shows task statistics and a bar chart.
3. Tasks: add a task or click a status to move it forward. The header shows new notifications.
4. Settings: turn on "Simulate API errors" or "Slow network", then open Dashboard or Tasks
   to see the error and loading states.
5. Profile: change name and email, or sign out.

## Documentation

- [Architecture and diagram](docs/ARCHITECTURE.md)
- [Technical report](docs/REPORT.md)
