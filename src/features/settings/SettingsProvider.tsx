import { useState, type ReactNode } from 'react'
import { apiConfig } from '../../core/api/client'
import { SettingsContext, type Settings } from './SettingsContext'

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>({
    simulateErrors: false,
    slowNetwork: false,
  })

  function updateSettings(next: Settings) {
    apiConfig.failRequests = next.simulateErrors
    apiConfig.delay = next.slowNetwork ? 2000 : 500
    setSettings(next)
  }

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  )
}
