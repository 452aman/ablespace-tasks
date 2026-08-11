'use client'

interface HeaderProps {
  onMenuClick: () => void
  onNewTask: () => void
  taskCount: number
}

export default function Header({ onMenuClick, onNewTask, taskCount }: HeaderProps) {
  return (
    <header
      className="flex items-center justify-between px-4 md:px-6 h-16 flex-shrink-0"
      style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {/* Left: hamburger + title */}
      <div className="flex items-center gap-3">
        {/* Hamburger — mobile only */}
        <button
          className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg transition-colors duration-150"
          style={{ color: 'var(--text-muted)' }}
          onClick={onMenuClick}
          aria-label="Open sidebar"
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--surface-2)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6"  x2="21" y2="6"  />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <div className="flex items-center gap-3">
          <h1 className="text-base font-semibold" style={{ color: 'var(--text)' }}>My Board</h1>
          {taskCount > 0 && (
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{
                background: 'rgba(99,102,241,0.15)',
                color: 'var(--accent)',
                border: '1px solid rgba(99,102,241,0.25)',
              }}
            >
              {taskCount} task{taskCount !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>

      {/* Right: New Task button */}
      <button
        onClick={onNewTask}
        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150"
        style={{
          background: 'var(--accent)',
          color: '#fff',
          boxShadow: '0 2px 8px rgba(99,102,241,0.35)',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent-hover)' }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent)' }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        New Task
      </button>
    </header>
  )
}
