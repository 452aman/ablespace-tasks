'use client'

import type { Task, TaskStatus } from '@/lib/types'
import TaskCard from './TaskCard'

interface KanbanBoardProps {
  tasks: Task[]
  loading: boolean
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onUpdateStatus: (id: string, status: TaskStatus) => void
  onNewTask: (defaultStatus: TaskStatus) => void
}

interface Column {
  id: TaskStatus
  label: string
  accentColor: string
  accentBg: string
  emptyIcon: React.ReactNode
  emptyText: string
}

const COLUMNS: Column[] = [
  {
    id: 'todo',
    label: 'Todo',
    accentColor: '#94a3b8',
    accentBg: 'rgba(148,163,184,0.1)',
    emptyText: 'Nothing here yet. Add your first task!',
    emptyIcon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8"  y1="12" x2="16" y2="12" />
      </svg>
    ),
  },
  {
    id: 'in_progress',
    label: 'In Progress',
    accentColor: '#f59e0b',
    accentBg: 'rgba(245,158,11,0.1)',
    emptyText: 'No tasks in progress. Start working!',
    emptyIcon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14"  />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </svg>
    ),
  },
  {
    id: 'done',
    label: 'Done',
    accentColor: '#22c55e',
    accentBg: 'rgba(34,197,94,0.1)',
    emptyText: 'No completed tasks yet. Keep going!',
    emptyIcon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
]

function SkeletonCard() {
  return (
    <div
      className="rounded-xl p-4 animate-pulse"
      style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
    >
      <div className="h-3 rounded mb-3" style={{ background: 'var(--border)', width: '40%' }} />
      <div className="h-4 rounded mb-2" style={{ background: 'var(--border)', width: '85%' }} />
      <div className="h-3 rounded"     style={{ background: 'var(--border)', width: '60%' }} />
    </div>
  )
}

export default function KanbanBoard({
  tasks,
  loading,
  onEdit,
  onDelete,
  onUpdateStatus,
  onNewTask,
}: KanbanBoardProps) {
  return (
    <div className="flex gap-4 h-full min-h-0 overflow-x-auto pb-4">
      {COLUMNS.map(col => {
        const colTasks = tasks.filter(t => t.status === col.id)
        return (
          <div
            key={col.id}
            className="flex flex-col flex-shrink-0 rounded-2xl"
            style={{
              width: '300px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              minWidth: '260px',
            }}
          >
            {/* Column header */}
            <div
              className="flex items-center justify-between px-4 py-3 flex-shrink-0"
              style={{ borderBottom: '1px solid var(--border)' }}
            >
              <div className="flex items-center gap-2">
                {/* Color dot */}
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: col.accentColor }}
                />
                <h2 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
                  {col.label}
                </h2>
                {/* Count badge */}
                <span
                  className="text-xs font-semibold px-1.5 py-0.5 rounded-md min-w-[20px] text-center"
                  style={{
                    background: col.accentBg,
                    color: col.accentColor,
                  }}
                >
                  {colTasks.length}
                </span>
              </div>

              {/* Add task button */}
              <button
                onClick={() => onNewTask(col.id)}
                title={`Add task to ${col.label}`}
                className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors duration-150"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--surface-2)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5"  y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>

            {/* Cards list */}
            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
              {loading ? (
                <>
                  <SkeletonCard />
                  <SkeletonCard />
                </>
              ) : colTasks.length === 0 ? (
                /* Empty state */
                <div
                  className="flex flex-col items-center justify-center py-10 px-4 text-center"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {col.emptyIcon}
                  <p className="text-xs mt-3 leading-relaxed" style={{ maxWidth: '160px' }}>
                    {col.emptyText}
                  </p>
                  <button
                    onClick={() => onNewTask(col.id)}
                    className="mt-4 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors duration-150"
                    style={{
                      background: col.accentBg,
                      color: col.accentColor,
                      border: `1px solid ${col.accentColor}30`,
                    }}
                  >
                    + Add task
                  </button>
                </div>
              ) : (
                colTasks.map(task => (
                  <div key={task.id} className="animate-fade-in">
                    <TaskCard
                      task={task}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onUpdateStatus={onUpdateStatus}
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
