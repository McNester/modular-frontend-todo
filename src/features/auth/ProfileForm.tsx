import { useState, type FormEvent } from 'react'
import type { User } from './authApi'

type Props = {
  user: User
  saving: boolean
  message: string | null
  error: string | null
  onSave: (name: string, email: string) => void
  onLogout: () => void
}

export function ProfileForm({ user, saving, message, error, onSave, onLogout }: Props) {
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onSave(name, email)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <p className="muted">Signed in as {user.username}</p>
      {error && <div className="error">{error}</div>}
      <label>
        Name
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Email
        <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <div className="row">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
        <button type="button" onClick={onLogout}>
          Sign out
        </button>
      </div>
      {message && <p className="muted">{message}</p>}
    </form>
  )
}
