import { useState, type FormEvent } from 'react'

type Props = {
  loading: boolean
  error: string | null
  onSubmit: (username: string, password: string) => void
}

export function LoginForm({ loading, error, onSubmit }: Props) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onSubmit(username, password)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      <label>
        Username
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <button type="submit" disabled={loading}>
        {loading ? 'Signing in...' : 'Sign in'}
      </button>
      <p className="muted">Use demo / demo</p>
    </form>
  )
}
