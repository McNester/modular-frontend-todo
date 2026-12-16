import { useReducer, type ReactNode } from 'react'
import { NotificationsContext, type Notification } from './NotificationsContext'

type Action =
  | { type: 'add'; notification: Notification }
  | { type: 'markAllRead' }
  | { type: 'clear' }

function reducer(state: Notification[], action: Action): Notification[] {
  switch (action.type) {
    case 'add':
      return [action.notification, ...state]
    case 'markAllRead':
      return state.map((n) => ({ ...n, read: true }))
    case 'clear':
      return []
  }
}

let nextId = 1

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, dispatch] = useReducer(reducer, [])

  function notify(text: string) {
    const notification = {
      id: nextId++,
      text,
      time: new Date().toLocaleTimeString(),
      read: false,
    }
    dispatch({ type: 'add', notification })
  }

  const value = {
    notifications,
    unreadCount: notifications.filter((n) => !n.read).length,
    notify,
    markAllRead: () => dispatch({ type: 'markAllRead' }),
    clear: () => dispatch({ type: 'clear' }),
  }

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>
}
