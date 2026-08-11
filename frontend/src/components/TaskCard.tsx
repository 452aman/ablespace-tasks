'use client'

import type { Task, TaskStatus } from '@/lib/types'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onUpdateStatus: (id: string, status: TaskStatus) => void
}

const STATUS_ORDER: TaskStatus[] = ['todo', 'in_progress', 'done']

const PRIORITY_CONFIG = {
  low:    { label: 'Low',    color: '#22c55e', bg: 'rgba(34,197,94,0.1)',   border: 'rgba(34,197,94,0.2)'   },
  medium: { label: 'Medium', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.2)'  },
  high:   { label: 'High',   color: '#ef4444', bg: 'rgba(239,68,68,0.1)',   border: 'rgba(239,68,68,0.2)'   },
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function isOverdue(dateStr: string): boolean {
  return new Date(dateStr) < new Date(new Date().toDateString())
}

export default function TaskCard({ task, onEdit, onDelete, onUpdateStatus }: TaskCardProps) {
  const currentIdx = STATUS_ORDER.indexOf(task.status)
  const canMoveLeft  = currentIdx > 0
  const canMoveRight = currentIdx < STATUS_ORDER.length - 1

  const priority = PRIORITY_CONFIG[task.priority]
  const overdue  = task.dueDate && task.status !== 'done' && isOverdue(task.dueDate)

  function moveLeft()  { if (canMoveLeft)  onUpdateStatus(task.id, STATUS_ORDER[currentIdx - 1]) }
  function moveRight() { if (canMoveRight) onUpdateStatus(task.id, STATUS_ORDER[currentIdx + 1]) }

  return (
    <div
      className="group relative rounded-xl p-4 transition-all duration-200 cursor-default"
      style={{
        background: 'var(--surface-2)',
        border: '1px solid var(--border)',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.borderColor = 'rgba(99,102,241,0.3)'
        el.style.transform = 'translateY(-1px)'
        el.style.boxShadow = '0 4px 16px rgba(0,0,0,0.2)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.borderColor = 'var(--border)'
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = 'none'
      }}
    >
      {/* Header row: priority + actions */}
      <div className="flex items-start justify-between gap-2 mb-2">
        {/* Priority badge */}
        <span
          className="inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0"
          style={{
            color: priority.color,
            background: priority.bg,
            border: `1px solid ${priority.border}`,
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ background: priority.color }}
          />
          {priority.label}
        </span>

        {/* Action buttons — appear on hover */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          {/* Move left */}
          {canMoveLeft && (
            <button
              onClick={moveLeft}
              title="Move left"
              className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors duration-150"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--surface)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          {/* Move right */}
          {canMoveRight && (
            <button
              onClick={moveRight}
              title="Move right"
              className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors duration-150"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--surface)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}

          {/* Edit */}
          <button
            onClick={() => onEdit(task)}
            title="Edit task"
            className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors duration-150"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(99,102,241,0.1)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--accent)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)' }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(task.id)}
            title="Delete task"
            className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors duration-150"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.1)'; (e.currentTarget as HTMLButtonElement).style.color = '#ef4444' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)' }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </button>
        </div>
      </div>

      {/* Title */}
      <h3
        className="text-sm font-semibold mb-1 leading-snug"
        style={{ color: 'var(--text)' }}
      >
        {task.title}
      </h3>

      {/* Description preview */}
      {task.description && (
        <p
          className="text-xs leading-relaxed mb-3 line-clamp-1"
          style={{ color: 'var(--text-muted)' }}
        >
          {task.description}
        </p>
      )}

      {/* Due date */}
      {task.dueDate && (
        <div className="flex items-center gap-1.5 mt-2">
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke={overdue ? '#ef4444' : 'var(--text-muted)'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8"  y1="2" x2="8"  y2="6" />
            <line x1="3"  y1="10" x2="21" y2="10" />
          </svg>
          <span
            className="text-xs font-medium"
            style={{ color: overdue ? '#ef4444' : 'var(--text-muted)' }}
          >
            {overdue ? `Overdue · ${formatDate(task.dueDate)}` : formatDate(task.dueDate)}
          </span>
        </div>
      )}
    </div>
  )
}
