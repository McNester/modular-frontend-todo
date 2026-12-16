import { Page } from '../../shared/components/Page'
import { useSettings } from './SettingsContext'
import { SettingsForm } from './SettingsForm'

export function SettingsPage() {
  const { settings, updateSettings } = useSettings()

  return (
    <Page title="Settings">
      <SettingsForm settings={settings} onChange={updateSettings} />
      <p className="muted">
        These options change how the mock API behaves. Open Dashboard or Tasks to see loading and
        error states.
      </p>
    </Page>
  )
}
