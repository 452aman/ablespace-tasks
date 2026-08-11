import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Board — TaskFlow',
}

export default function BoardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
