import type { Notification } from './NotificationsContext'

type Props = {
  notifications: Notification[]
}

export function NotificationList({ notifications }: Props) {
  if (notifications.length === 0) {
    return <p className="muted">No notifications</p>
  }

  return (
    <ul className="list">
      {notifications.map((n) => (
        <li key={n.id}>
          <span style={{ fontWeight: n.read ? 400 : 600 }}>{n.text}</span>
          <span className="muted">{n.time}</span>
        </li>
      ))}
    </ul>
  )
}
