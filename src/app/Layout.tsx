import type { ReactNode } from 'react'
import { useNotifications } from '../features/notifications'

export type PageName = 'dashboard' | 'tasks' | 'notifications' | 'settings' | 'profile'

const links: { name: PageName; label: string }[] = [
  { name: 'dashboard', label: 'Dashboard' },
  { name: 'tasks', label: 'Tasks' },
  { name: 'notifications', label: 'Notifications' },
  { name: 'settings', label: 'Settings' },
  { name: 'profile', label: 'Profile' },
]

type Props = {
  page: PageName
  onNavigate: (page: PageName) => void
  children: ReactNode
}

export function Layout({ page, onNavigate, children }: Props) {
  const { unreadCount } = useNotifications()

  return (
    <div className="container">
      <header>
        <strong>Modular Front</strong>
        <nav>
          {links.map((link) => (
            <button
              key={link.name}
              className={page === link.name ? 'link active' : 'link'}
              onClick={() => onNavigate(link.name)}
            >
              {link.label}
              {link.name === 'notifications' && unreadCount > 0 && ` (${unreadCount})`}
            </button>
          ))}
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}
