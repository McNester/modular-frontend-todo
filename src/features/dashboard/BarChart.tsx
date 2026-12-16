type Bar = {
  label: string
  value: number
}

type Props = {
  bars: Bar[]
}

export function BarChart({ bars }: Props) {
  const max = Math.max(1, ...bars.map((bar) => bar.value))

  return (
    <div>
      {bars.map((bar) => (
        <div key={bar.label} className="bar-row">
          <span className="bar-label">{bar.label}</span>
          <div className="bar-track">
            <div className="bar" style={{ width: `${(bar.value / max) * 100}%` }} />
          </div>
          <span className="bar-value">{bar.value}</span>
        </div>
      ))}
    </div>
  )
}
