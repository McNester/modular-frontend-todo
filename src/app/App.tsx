import { useState } from 'react'
import { Layout, type PageName } from './Layout'
import { Page } from '../shared/components/Page'
import { AuthProvider, LoginPage, ProfilePage, useAuth } from '../features/auth'
import { TasksPage } from '../features/tasks'

function Shell() {
  const { user } = useAuth()
  const [page, setPage] = useState<PageName>('dashboard')

  if (!user) {
    return <LoginPage />
  }

  return (
    <Layout page={page} onNavigate={setPage}>
      {page === 'tasks' && <TasksPage />}
      {page === 'profile' && <ProfilePage />}
      {page !== 'tasks' && page !== 'profile' && <Page title={page}>Coming soon</Page>}
    </Layout>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  )
}
