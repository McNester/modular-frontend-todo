# Architecture

## Overview

The app uses a feature-based architecture with three layers:

1. **app** - wires everything together (providers, layout, which page is shown).
2. **features** - independent functional modules. Each owns its UI, logic and data access.
3. **core / shared** - code used by all features: API client, reusable components and hooks.

Dependencies go one way: `app -> features -> core/shared`. Shared code never imports a feature.

## Diagram

```mermaid
flowchart TD
    subgraph App["app layer"]
        App1[App.tsx<br/>providers + page switch]
        Layout[Layout.tsx<br/>header and navigation]
    end

    subgraph Providers["global state (Context API)"]
        SettingsCtx[SettingsContext]
        NotifCtx[NotificationsContext]
        AuthCtx[AuthContext]
    end

    subgraph Features["features"]
        Auth[auth<br/>LoginPage, ProfilePage]
        Dashboard[dashboard<br/>DashboardPage, StatsView, BarChart]
        Tasks[tasks<br/>TasksPage, useTasks, TaskList, TaskForm]
        Notif[notifications<br/>NotificationsPage, NotificationList]
        Settings[settings<br/>SettingsPage, SettingsForm]
    end

    subgraph Shared["shared"]
        UseAsync[useAsync hook]
        UI[Page, Loader, ErrorMessage]
    end

    subgraph Core["core/api"]
        Client[client.ts<br/>api.get / post / patch]
        Mock[mockServer.ts<br/>in-memory REST API]
    end

    App1 --> Providers
    App1 --> Layout
    App1 --> Features
    Layout --> NotifCtx

    Auth --> AuthCtx
    Tasks -->|notify| NotifCtx
    Notif --> NotifCtx
    Settings --> SettingsCtx
    SettingsCtx -->|configures| Client

    Dashboard --> UseAsync
    Tasks --> UseAsync
    Features --> UI

    Auth --> Client
    Dashboard --> Client
    Tasks --> Client
    Client --> Mock
```

## Component responsibilities

| Layer | Example | Responsibility |
| --- | --- | --- |
| Container | `TasksPage`, `DashboardPage`, `LoginPage` | Get data, hold UI state, pass props and callbacks down |
| Presenter | `TaskList`, `StatsView`, `BarChart`, `LoginForm` | Render props only. No API calls, no context |
| Logic hook | `useTasks`, `useAsync` | Business logic and async state |
| Context | `AuthContext`, `NotificationsContext`, `SettingsContext` | Global state shared between features |
| Data access | `tasksApi.ts`, `authApi.ts`, `dashboardApi.ts` | Calls to the API client, typed results |
| API client | `core/api/client.ts` | One place for requests, delay and errors |

## Data flow example: adding a task

1. User types a title in `TaskForm` (presenter) and submits.
2. `TaskForm` calls `onAdd(title)`, a prop from `TasksPage` (container).
3. `TasksPage` gets `addTask` from `useTasks` (logic hook).
4. `useTasks` calls `createTask` in `tasksApi.ts`, which calls `api.post('/tasks')`.
5. On success `useTasks` calls `notify(...)` from `NotificationsContext` and reloads the list.
6. `Layout` reads `unreadCount` from the same context and shows `Notifications (1)`.

Tasks and the header never import each other. They only share the notifications context.

## Communication between independent components

- **tasks -> notifications -> layout**: tasks sends messages through `notify`, the header shows the unread count.
- **settings -> API client -> dashboard / tasks**: settings changes `apiConfig`, so every feature
  that loads data shows loading or error states without knowing about settings.
- **auth -> app**: `App` shows `LoginPage` while `user` is `null`.
