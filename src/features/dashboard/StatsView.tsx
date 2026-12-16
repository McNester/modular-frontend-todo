import type { Stats } from './dashboardApi'

type Props = {
  stats: Stats
}

export function StatsView({ stats }: Props) {
  const progress = stats.total === 0 ? 0 : Math.round((stats.done / stats.total) * 100)

  const items = [
    { label: 'Total tasks', value: stats.total },
    { label: 'In progress', value: stats.inProgress },
    { label: 'Done', value: stats.done },
    { label: 'Completed', value: `${progress}%` },
  ]

  return (
    <div className="stats">
      {items.map((item) => (
        <div key={item.label}>
          <div className="stat-value">{item.value}</div>
          <div className="muted">{item.label}</div>
        </div>
      ))}
    </div>
  )
}
