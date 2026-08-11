'use client'

import type { Theme } from '@/lib/types'

interface ThemeSwitcherProps {
  theme: Theme
  setTheme: (t: Theme) => void
}

const THEMES: { id: Theme; label: string; dot: string; ring: string }[] = [
  { id: 'dark',   label: 'Dark',   dot: '#6366f1', ring: 'rgba(99,102,241,0.4)' },
  { id: 'light',  label: 'Light',  dot: '#f5f5f8', ring: 'rgba(200,200,220,0.5)' },
  { id: 'purple', label: 'Purple', dot: '#a78bfa', ring: 'rgba(167,139,250,0.4)' },
]

export default function ThemeSwitcher({ theme, setTheme }: ThemeSwitcherProps) {
  return (
    <div className="flex items-center gap-2">
      {THEMES.map(t => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          title={t.label}
          className="relative w-7 h-7 rounded-full transition-transform duration-150 hover:scale-110"
          style={{
            background: t.dot,
            boxShadow: theme === t.id ? `0 0 0 2px var(--surface), 0 0 0 4px ${t.ring}` : 'none',
            outline: 'none',
          }}
          aria-label={`Switch to ${t.label} theme`}
        >
          {theme === t.id && (
            <span
              className="absolute inset-0 flex items-center justify-center"
              style={{ color: t.id === 'light' ? '#333' : '#fff' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
