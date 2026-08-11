# TaskFlow — AbleSpace Technical Assessment

A full-stack task management app built with Next.js, NestJS, and SQLite.

## Live URLs

- **Frontend**: https://frontend-3l7794cqb-aman-68df.vercel.app
- **Backend API**: https://ablespace-backend-nohy.onrender.com/api

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 14 (App Router), Tailwind CSS, TypeScript |
| Backend | NestJS, TypeScript, TypeORM |
| Database | SQLite (better-sqlite3) |
| Auth | JWT (guest login) |
| Deploy | Vercel (frontend) + Render (backend) |

## Features

- **Guest login** — one-click session, JWT stored in localStorage
- **Kanban board** — Todo / In Progress / Done columns
- **Task CRUD** — title, description, priority (low/medium/high), due date, status
- **3 themes** — Dark, Light, Purple (persisted across page refreshes via localStorage + `data-theme` on `<html>`)
- **Responsive** — sidebar collapses to overlay on mobile
- **Overdue detection** — due dates in the past shown in red

## Project Structure

```
├── backend/               # NestJS API
│   └── src/
│       ├── auth/          # Guest login, JWT strategy, guard
│       └── tasks/         # Task CRUD, entities, DTOs
└── frontend/              # Next.js App Router
    └── src/
        ├── app/           # Pages: /, /login, /board
        ├── components/    # Sidebar, Header, KanbanBoard, TaskCard, TaskModal
        ├── hooks/         # useTasks, useTheme
        └── lib/           # api.ts, types.ts
```

## API Endpoints

```
POST /api/auth/guest         → { token, user }
GET  /api/tasks              → Task[]           (requires Bearer token)
POST /api/tasks              → Task             (requires Bearer token)
PATCH /api/tasks/:id         → Task             (requires Bearer token)
DELETE /api/tasks/:id                           (requires Bearer token)
```

## Running Locally

```bash
# Backend
cd backend
npm install
cp .env.example .env        # set JWT_SECRET
npm run start:dev           # runs on :4000

# Frontend
cd frontend
npm install
# .env.local already has NEXT_PUBLIC_API_URL=http://localhost:4000/api
npm run dev                 # runs on :3000
```

## Design Notes

- Figma link was inaccessible without authentication, so I built a clean Kanban-style task manager following common design patterns and AbleSpace's own dark-purple aesthetic (visible in the Caseload screenshot)
- CSS variables drive all 3 themes — switching themes updates `data-theme` on `<html>` with zero flash on reload via an inline script in layout.tsx
- All API calls are user-scoped — tasks from one guest session are invisible to another

## Part 2 — AbleSpace Product Walkthrough

See [ABLESPACE_WALKTHROUGH.md](./ABLESPACE_WALKTHROUGH.md)
