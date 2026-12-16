import { useState } from 'react'
import { Layout, type PageName } from './Layout'
import { Page } from '../shared/components/Page'
import { AuthProvider, LoginPage, ProfilePage, useAuth } from '../features/auth'
import { TasksPage } from '../features/tasks'
import { DashboardPage } from '../features/dashboard'
import { NotificationsPage, NotificationsProvider } from '../features/notifications'

function Shell() {
  const { user } = useAuth()
  const [page, setPage] = useState<PageName>('dashboard')

  if (!user) {
    return <LoginPage />
  }

  return (
    <Layout page={page} onNavigate={setPage}>
      {page === 'dashboard' && <DashboardPage />}
      {page === 'tasks' && <TasksPage />}
      {page === 'notifications' && <NotificationsPage />}
      {page === 'profile' && <ProfilePage />}
      {page === 'settings' && <Page title={page}>Coming soon</Page>}
    </Layout>
  )
}

export default function App() {
  return (
    <NotificationsProvider>
      <AuthProvider>
        <Shell />
      </AuthProvider>
    </NotificationsProvider>
  )
}
