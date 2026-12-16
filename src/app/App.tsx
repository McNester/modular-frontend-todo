import { useState } from 'react'
import { Layout, type PageName } from './Layout'
import { Page } from '../shared/components/Page'

export default function App() {
  const [page, setPage] = useState<PageName>('dashboard')

  return (
    <Layout page={page} onNavigate={setPage}>
      <Page title={page}>Coming soon</Page>
    </Layout>
  )
}
