import { createContext, useContext } from 'react'

export type Notification = {
  id: number
  text: string
  time: string
  read: boolean
}

type NotificationsContextValue = {
  notifications: Notification[]
  unreadCount: number
  notify: (text: string) => void
  markAllRead: () => void
  clear: () => void
}

export const NotificationsContext = createContext<NotificationsContextValue | null>(null)

export function useNotifications() {
  const context = useContext(NotificationsContext)
  if (!context) {
    throw new Error('useNotifications must be used inside NotificationsProvider')
  }
  return context
}
