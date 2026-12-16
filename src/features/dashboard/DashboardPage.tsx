import { ErrorMessage } from '../../shared/components/ErrorMessage'
import { Loader } from '../../shared/components/Loader'
import { Page } from '../../shared/components/Page'
import { useAsync } from '../../shared/hooks/useAsync'
import { BarChart } from './BarChart'
import { getStats } from './dashboardApi'
import { StatsView } from './StatsView'

export function DashboardPage() {
  const { status, data, error, reload } = useAsync(getStats)

  return (
    <Page title="Dashboard">
      {status === 'loading' && <Loader />}
      {status === 'error' && <ErrorMessage message={error!} onRetry={reload} />}
      {status === 'success' && data && (
        <>
          <StatsView stats={data} />
          <h3>Tasks by status</h3>
          <BarChart
            bars={[
              { label: 'To do', value: data.todo },
              { label: 'In progress', value: data.inProgress },
              { label: 'Done', value: data.done },
            ]}
          />
        </>
      )}
    </Page>
  )
}
