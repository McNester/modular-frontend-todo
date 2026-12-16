# Technical Report: Modular Frontend Architecture

## 1. Introduction

This report describes the design and implementation of a small project management web application.
The goal was not to build a large product but to show a frontend architecture that is modular,
easy to maintain and easy to grow.

The application has five functional modules:

- authentication and profile management;
- dashboard with analytics;
- task management;
- data visualization (bar chart and statistics);
- notifications and user settings.

The app is built with React 19 and TypeScript. Global state uses the Context API with `useReducer`.
Data comes from a mock REST API that runs in the browser.

## 2. Requirements analysis

From the assignment the following requirements were taken:

| Requirement | How it is covered |
| --- | --- |
| Several functional modules | Five folders in `src/features` |
| Independent development of modules | Each feature owns its UI, logic and API calls and exposes a small public API through `index.ts` |
| Minimal dependencies between components | Features talk through contexts, not through direct imports of each other's components |
| Separation of UI, logic and data access | Presenter components, hooks/contexts, and `*Api.ts` files |
| Shared services or custom hooks | `useAsync` hook, `api` client, shared UI components |
| Global state | `AuthContext`, `NotificationsContext`, `SettingsContext` |
| Async data with loading, success, error | `useAsync` hook with a reducer, mock API with delay and simulated errors |
| Communication between independent components | Tasks send notifications that the header shows; settings change API behaviour for all features |

Non-functional requirements:

- The code must be simple enough to read in a few minutes.
- No extra libraries if React can do it on its own.
- The design must be clean and minimal.

## 3. Architecture

### 3.1 Layers

The source code is split into three layers:

```
src/
  app/        composition root
  features/   functional modules
  core/       API client and mock server
  shared/     reusable components and hooks
```

The rule is that dependencies go only one way: `app -> features -> core/shared`.
`shared` and `core` never import a feature. This keeps the base code reusable and stops
circular imports.

- **app** creates the providers, renders the layout and decides which page is visible.
  It is the only place that knows about all features.
- **features** contain the actual functionality. A feature can be added or removed by adding or
  removing one folder and one line in `App.tsx`.
- **core** contains the API client. All network traffic goes through it.
- **shared** contains generic code with no business meaning: `Page`, `Loader`, `ErrorMessage`
  and the `useAsync` hook.

The architecture diagram is in [ARCHITECTURE.md](ARCHITECTURE.md).

### 3.2 Feature-based structure

Each feature folder follows the same pattern:

```
features/tasks/
  tasksApi.ts     data access
  useTasks.ts     business logic
  TasksPage.tsx   container
  TaskList.tsx    presenter
  TaskForm.tsx    presenter
  index.ts        public API
```

Grouping by feature instead of by file type (all components in one folder, all hooks in another)
means that everything needed to understand or change "tasks" is in one place. A developer working
on tasks does not need to open files of other features.

`index.ts` acts as the public API of a module. Other code imports `TasksPage` from
`features/tasks`, not from `features/tasks/TasksPage`. Internal files can be renamed or split
without breaking other modules.

### 3.3 Container / Presenter pattern

Components are split into two kinds:

- **Containers** (`TasksPage`, `DashboardPage`, `LoginPage`, `ProfilePage`, `SettingsPage`,
  `NotificationsPage`) get data from hooks or contexts, keep UI state such as `loading` and
  `error`, and pass data and callbacks to presenters.
- **Presenters** (`TaskList`, `TaskForm`, `StatsView`, `BarChart`, `LoginForm`, `ProfileForm`,
  `NotificationList`, `SettingsForm`) only receive props and render them. They do not call the
  API and do not read contexts. The only state they keep is local form input.

Benefits:

- presenters are easy to reuse and test, because output depends only on props;
- the UI can be redesigned without touching logic;
- logic can be changed without touching markup.

### 3.4 Business logic in hooks and contexts

Logic that is more than a few lines is moved out of components:

- `useTasks` loads tasks, creates them, moves them to the next status and sends notifications.
  `TasksPage` only connects this hook to the presenters.
- `AuthProvider` contains `login`, `logout` and `updateProfile`. The login page does not know how
  login works, it only calls `login(username, password)`.

### 3.5 Data access layer

Every feature has its own `*Api.ts` file with small typed functions:

```ts
export function getTasks() {
  return api.get<Task[]>('/tasks')
}
```

These functions use one shared client (`core/api/client.ts`) with `get`, `post` and `patch`.
The client currently passes requests to `mockServer.ts`, an in-memory fake backend that answers
like a REST API (`GET /tasks`, `POST /tasks`, `PATCH /tasks/:id`, `GET /stats`, `POST /login`,
`PATCH /profile`).

To use a real backend only `client.ts` has to change: the `send` function would call `fetch`
instead of `handleRequest`. No feature code would change.

### 3.6 Global state with Context API

Three contexts hold state that more than one part of the app needs:

| Context | State | Used by |
| --- | --- | --- |
| `AuthContext` | current user, login, logout, updateProfile | `App`, `LoginPage`, `ProfilePage` |
| `NotificationsContext` | list of notifications, unread count, notify, markAllRead, clear | `Layout`, `useTasks`, `NotificationsPage` |
| `SettingsContext` | simulate errors, slow network | `SettingsPage`, and through it the API client |

Each context is split into two files:

- `XContext.ts` creates the context and exports a `useX()` hook that throws a clear error if used
  outside the provider;
- `XProvider.tsx` holds the state and the functions that change it.

Server data (tasks, stats) is not stored in global state. It is loaded by the page that needs it.
Only real app-wide state is global. This keeps contexts small and avoids extra re-renders.

The providers are nested in `App.tsx`:

```tsx
<SettingsProvider>
  <NotificationsProvider>
    <AuthProvider>
      <Shell />
    </AuthProvider>
  </NotificationsProvider>
</SettingsProvider>
```

## 4. Implementation

### 4.1 Authentication and profile

The user signs in with `demo` / `demo`. Wrong credentials return an error from the mock server,
which is shown in the form. While the request is running the button shows "Signing in..." and is
disabled. After a successful login `AuthContext` stores the user and `App` shows the main layout.

The profile page lets the user change name and email and sign out.

### 4.2 Dashboard and data visualization

The dashboard loads statistics from `GET /stats` and shows:

- four numbers: total, in progress, done and percent completed (`StatsView`);
- a horizontal bar chart of tasks by status (`BarChart`).

The chart is built from plain `div` elements. The width of each bar is
`value / max * 100%`. No chart library is used because the chart is simple and a library would add
size and another API to learn.

### 4.3 Tasks

The user can add a task and click its status to move it `todo -> in progress -> done -> todo`.
After each change the list is reloaded from the API, so the UI always shows the server state.

### 4.4 Notifications

Notifications are created by other features through `notify(text)`. The header shows
`Notifications (n)` for unread ones. The notifications page lets the user mark them as read or clear
them.

### 4.5 Settings

Settings control the mock API:

- **Simulate API errors** - every request fails;
- **Slow network** - every request takes 2 seconds instead of 0.5.

This makes it possible to demonstrate loading and error states live.

## 5. Asynchronous state management

### 5.1 The `useAsync` hook

All data loading uses one reusable hook:

```ts
const { status, data, error, reload } = useAsync(getStats)
```

Inside, the state is managed by a reducer with three actions:

| Action | New state |
| --- | --- |
| `start` | `status: 'loading'`, error cleared, old data kept |
| `success` | `status: 'success'`, new data |
| `error` | `status: 'error'`, error message, old data kept |

Using a reducer makes state changes predictable: every change goes through one function, the
possible transitions are listed in one `switch`, and there is no state where `loading` and `error`
are both true by mistake.

Old data is kept during reload. Because of this the task list does not disappear when a task is
added; it is just replaced when new data arrives.

`reload` is returned so that the UI can retry after an error (the "Retry" button) and so that
`useTasks` can refresh the list after a change.

### 5.2 Loading, success and error in the UI

Every page that loads data renders the three states:

```tsx
{status === 'loading' && <Loader />}
{status === 'error' && <ErrorMessage message={error} onRetry={reload} />}
{status === 'success' && <StatsView stats={data} />}
```

`Loader` and `ErrorMessage` are shared components, so all pages look and behave the same.

Actions that are not data loading (login, save profile, add task) keep their own `loading` and
`error` state in the container, because they start on a user event and not on mount.

### 5.3 Predictable updates

- Reducers in `useAsync` and `NotificationsProvider` never mutate state; they always return new
  objects and arrays.
- The mock server returns copies of its data, so components cannot change the "database" by
  accident.
- After a write (create or update task) the list is loaded again from the server instead of being
  patched by hand. This is slightly slower but the UI can never drift from the server.

### 5.4 Communication between independent components

`TasksPage` and `Layout` know nothing about each other. When a task is created:

1. `useTasks` calls `notify('Task "X" created')`;
2. `NotificationsProvider` adds the message through its reducer;
3. `Layout` re-renders with the new `unreadCount`.

In the same way `SettingsPage` changes `apiConfig`, and every feature that uses the API client
shows errors or slow loading without importing anything from settings.

## 6. Architectural evaluation

### 6.1 Strengths

- Features are isolated and have a small public API.
- UI, logic and data access are in different files with clear names.
- One API client and one async hook remove repeated code.
- Replacing the mock server with a real backend touches one file.
- No libraries besides React, so there is little to learn and nothing to update.

### 6.2 Scalability and maintainability issues

1. **Context re-renders.** When a context value changes, every component that uses it re-renders.
   With three small contexts this is fine. With many consumers and frequent updates it could
   become slow. Fixes: split contexts further, use `useMemo` for the value, or move to a store
   with selectors such as Redux Toolkit or Zustand.
2. **No caching of server data.** Each page loads its data again when opened. In a bigger app the
   same data could be requested many times. A library like TanStack Query would add caching,
   deduplication and background refresh.
3. **Manual page switching.** Pages are switched with `useState` in `App.tsx`. There are no URLs, so
   the browser back button and deep links do not work. For a real product React Router should be
   added.
4. **Feature-to-feature dependency.** `tasks` imports `useNotifications` from `notifications`.
   This is allowed (through the public API), but if many features depend on each other the
   structure turns into a web. A rule or a lint check that limits cross-feature imports would help.
5. **Provider nesting.** Every new global context adds another level in `App.tsx`. The order
   matters when one provider needs another.
6. **Global API config.** `apiConfig` is a mutable module object. It is simple, but it is hidden
   global state outside React. In a real app this would be replaced by the real network.
7. **No tests.** The structure makes testing easy (presenters are pure, logic is in hooks), but
   tests are not included in this version.

## 7. Comparison with alternative architectures

### 7.1 Context API vs Redux Toolkit

| | Context API (chosen) | Redux Toolkit |
| --- | --- | --- |
| Setup | Built into React | Extra packages, store, slices |
| Boilerplate | Low | Medium |
| Re-renders | All consumers re-render | Only components whose selected data changed |
| DevTools | React DevTools only | Time-travel debugging, action log |
| Async | Own hook (`useAsync`) | `createAsyncThunk` or RTK Query |
| Best for | Small to medium apps, few global values | Large apps, a lot of shared and changing state |

For this app the global state is small: one user, a list of notifications and two settings.
Redux Toolkit would add a store, slices and a provider to solve a problem the app does not have.
The reducer pattern is still used (`useReducer`), so moving to Redux later is mostly a matter of
moving reducers into slices.

### 7.2 Feature-based vs layer-based (type-based) folders

A common alternative is to group by type:

```
src/components/  src/hooks/  src/services/  src/pages/
```

This is easy at the start, but as the app grows each folder fills with unrelated files and
changing one feature means editing files in four folders. Feature-based folders keep related code
together and make it possible for different developers to work on different features with fewer
conflicts. The cost is that shared code must be clearly separated into `shared` and `core`.

### 7.3 Micro-frontends

Micro-frontends split the app into separately built and deployed applications. They give full
independence between teams but add a lot of complexity: build setup, shared dependencies,
communication between apps and consistent design. For one developer and five small features this
is too much. The feature-based structure gives most of the modularity with none of that cost, and
a feature folder could later be moved into its own package if needed.

## 8. Technology and design decisions

| Decision | Reason |
| --- | --- |
| React | Large ecosystem, component model fits Container/Presenter, required by the assignment options |
| TypeScript | Types for API responses and props catch errors at build time and document the code |
| Vite | Fast dev server and build, minimal config |
| Context API + `useReducer` | Built in, enough for the size of the global state, easy to explain |
| Mock API in the browser | Works offline, makes loading and error states easy to demonstrate |
| One API client | One place to add auth headers, logging or switch to `fetch` |
| Plain CSS | One small file, no build plugins, very simple minimal design |
| No router | Five pages and no need for URLs in this demo; listed as a limitation |
| No chart library | The bar chart is a few `div` elements |

## 9. Conclusion

The application meets the requirements of the assignment: it has five functional modules, a
clear separation between UI, logic and data access, shared hooks and services, global state with
the Context API, and async data loading with loading, success and error states. Independent
components communicate only through contexts.

The main trade-off was simplicity over features: no router, no caching and no tests. These are
the first things to add if the app grows, and the structure is ready for them without major
changes.
