import type { Settings } from './SettingsContext'

type Props = {
  settings: Settings
  onChange: (settings: Settings) => void
}

export function SettingsForm({ settings, onChange }: Props) {
  return (
    <div>
      <label className="check">
        <input
          type="checkbox"
          checked={settings.simulateErrors}
          onChange={(e) => onChange({ ...settings, simulateErrors: e.target.checked })}
        />
        Simulate API errors
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={settings.slowNetwork}
          onChange={(e) => onChange({ ...settings, slowNetwork: e.target.checked })}
        />
        Slow network (2s delay)
      </label>
    </div>
  )
}
