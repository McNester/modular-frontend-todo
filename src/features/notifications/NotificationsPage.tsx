import { Page } from '../../shared/components/Page'
import { NotificationList } from './NotificationList'
import { useNotifications } from './NotificationsContext'

export function NotificationsPage() {
  const { notifications, markAllRead, clear } = useNotifications()

  return (
    <Page title="Notifications">
      <div className="row">
        <button onClick={markAllRead}>Mark all as read</button>
        <button onClick={clear}>Clear</button>
      </div>
      <NotificationList notifications={notifications} />
    </Page>
  )
}
