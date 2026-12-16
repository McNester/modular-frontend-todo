import { useState } from 'react'
import { Page } from '../../shared/components/Page'
import { useAuth } from './AuthContext'
import { ProfileForm } from './ProfileForm'

export function ProfilePage() {
  const { user, updateProfile, logout } = useAuth()
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleSave(name: string, email: string) {
    setSaving(true)
    setMessage(null)
    setError(null)
    try {
      await updateProfile(name, email)
      setMessage('Profile saved')
    } catch (e) {
      setError((e as Error).message)
    }
    setSaving(false)
  }

  if (!user) {
    return null
  }

  return (
    <Page title="Profile">
      <ProfileForm
        user={user}
        saving={saving}
        message={message}
        error={error}
        onSave={handleSave}
        onLogout={logout}
      />
    </Page>
  )
}
