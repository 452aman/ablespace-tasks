'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import KanbanBoard from '@/components/KanbanBoard'
import TaskModal from '@/components/TaskModal'
import { useTasks } from '@/hooks/useTasks'
import type { Task, TaskStatus, CreateTaskInput, UpdateTaskInput } from '@/lib/types'

export default function BoardPage() {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Modal state
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>('todo')

  const { tasks, loading, error, createTask, updateTask, deleteTask } = useTasks()

  // Auth guard + mount check
  useEffect(() => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.replace('/login')
        return
      }
    } catch {
      router.replace('/login')
      return
    }
    setMounted(true)
  }, [router])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <div
          className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}
        />
      </div>
    )
  }

  function openNewTask(status: TaskStatus = 'todo') {
    setEditingTask(null)
    setDefaultStatus(status)
    setModalOpen(true)
  }

  function openEditTask(task: Task) {
    setEditingTask(task)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingTask(null)
  }

  async function handleSave(data: CreateTaskInput | UpdateTaskInput) {
    if (editingTask) {
      await updateTask(editingTask.id, data as UpdateTaskInput)
    } else {
      await createTask({ ...data as CreateTaskInput, status: defaultStatus })
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this task?')) return
    try {
      await deleteTask(id)
    } catch (err) {
      console.error('Delete failed:', err)
    }
  }

  async function handleUpdateStatus(id: string, status: TaskStatus) {
    try {
      await updateTask(id, { status })
    } catch (err) {
      console.error('Status update failed:', err)
    }
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg)' }}>
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Header */}
        <Header
          onMenuClick={() => setSidebarOpen(prev => !prev)}
          onNewTask={() => openNewTask('todo')}
          taskCount={tasks.length}
        />

        {/* Board content */}
        <main className="flex-1 overflow-hidden px-4 md:px-6 py-5">
          {error ? (
            <div
              className="flex flex-col items-center justify-center h-full gap-3"
              style={{ color: 'var(--text-muted)' }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ef4444', opacity: 0.7 }}>
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8"  x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p className="text-sm font-medium" style={{ color: '#ef4444' }}>{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="text-xs px-3 py-1.5 rounded-lg"
                style={{ background: 'var(--surface-2)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
              >
                Retry
              </button>
            </div>
          ) : (
            <KanbanBoard
              tasks={tasks}
              loading={loading}
              onEdit={openEditTask}
              onDelete={handleDelete}
              onUpdateStatus={handleUpdateStatus}
              onNewTask={openNewTask}
            />
          )}
        </main>
      </div>

      {/* Task Modal */}
      {modalOpen && (
        <TaskModal
          task={editingTask}
          defaultStatus={defaultStatus}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
