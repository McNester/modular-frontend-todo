import { createContext, useContext } from 'react'

export type Settings = {
  simulateErrors: boolean
  slowNetwork: boolean
}

type SettingsContextValue = {
  settings: Settings
  updateSettings: (settings: Settings) => void
}

export const SettingsContext = createContext<SettingsContextValue | null>(null)

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error('useSettings must be used inside SettingsProvider')
  }
  return context
}
