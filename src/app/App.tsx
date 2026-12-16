import { useState } from 'react'
import { Layout, type PageName } from './Layout'
import { AuthProvider, LoginPage, ProfilePage, useAuth } from '../features/auth'
import { DashboardPage } from '../features/dashboard'
import { NotificationsPage, NotificationsProvider } from '../features/notifications'
import { SettingsPage, SettingsProvider } from '../features/settings'
import { TasksPage } from '../features/tasks'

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
      {page === 'settings' && <SettingsPage />}
      {page === 'profile' && <ProfilePage />}
    </Layout>
  )
}

export default function App() {
  return (
    <SettingsProvider>
      <NotificationsProvider>
        <AuthProvider>
          <Shell />
        </AuthProvider>
      </NotificationsProvider>
    </SettingsProvider>
  )
}
