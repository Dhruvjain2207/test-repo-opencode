# OpenCode Task Board

A task management dashboard built to test OpenCode's ability to understand requirements, create UI components, manage state, validate forms, and persist browser data.

## Features

- **Task Management** — Create, edit, complete, and delete tasks with title, description, priority, and due date
- **Status & Priority** — Visual badges for To Do, In Progress, Completed statuses and Low, Medium, High priorities
- **Search & Filters** — Search by title/description, filter by status/priority, sort by newest/due date/priority
- **Dashboard Summary** — Total, completed, in-progress, and overdue task counts
- **Local Persistence** — All tasks saved to localStorage, survive page refresh
- **Dark Mode** — Toggle between light and dark themes
- **Export/Import** — Export tasks as JSON, import from JSON files
- **Toast Notifications** — Feedback for create, update, and delete actions
- **Responsive Design** — Works on mobile, tablet, and desktop
- **Form Validation** — Title required (3–100 chars), valid due date, inline error messages

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Headless UI (Dialog/Modal)
- date-fns (date formatting)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Scripts

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start development server       |
| `npm run build`   | Type-check and build for prod  |
| `npm run preview` | Preview production build       |
| `npm run lint`    | Run oxlint                     |

## Project Structure

```
src/
  components/
    ui/           Reusable UI primitives (Button, Input, Select, Modal, etc.)
    DashboardStats.tsx
    FiltersBar.tsx
    TaskCard.tsx
    TaskFormModal.tsx
    ToastContainer.tsx
  hooks/
    useTasks.ts    Task state, localStorage sync, filtering
    useModal.ts    Generic open/close modal state
    useUI.ts       Dark mode and toast state
  types/
    task.ts        Task, TaskFilters, DashboardStats interfaces
  utils/
    taskUtils.ts   Helpers for localStorage, create/update, validation
  App.tsx
  main.tsx
  index.css        Tailwind import, theme, dark mode variant, animations
```

## Data Model

```ts
type TaskStatus = "todo" | "in_progress" | "completed"
type TaskPriority = "low" | "medium" | "high"

interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  dueDate?: string     // ISO date string
  createdAt: string    // ISO datetime
  updatedAt: string    // ISO datetime
}
```

## Acceptance Criteria

- [x] Create, edit, complete, and delete tasks
- [x] Search, filter, and sort work together
- [x] Dashboard counts update immediately
- [x] Tasks survive page refresh
- [x] Responsive and accessible
- [x] Form validation prevents invalid submissions
- [x] Clean build and no lint errors
