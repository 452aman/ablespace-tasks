'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Theme } from '@/lib/types'

const STORAGE_KEY = 'theme'
const DEFAULT_THEME: Theme = 'dark'

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME)

  // Read saved theme on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Theme | null
      if (saved === 'dark' || saved === 'light' || saved === 'purple') {
        setThemeState(saved)
        document.documentElement.setAttribute('data-theme', saved)
      }
    } catch {
      // localStorage not available
    }
  }, [])

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
      document.documentElement.setAttribute('data-theme', next)
    } catch {
      // ignore
    }
  }, [])

  return { theme, setTheme }
}
