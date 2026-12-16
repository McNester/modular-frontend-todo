import { useState } from 'react'
import { useAuth } from './AuthContext'
import { LoginForm } from './LoginForm'

export function LoginPage() {
  const { login } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(username: string, password: string) {
    setLoading(true)
    setError(null)
    try {
      await login(username, password)
    } catch (e) {
      setError((e as Error).message)
      setLoading(false)
    }
  }

  return (
    <div className="login">
      <div className="login-box">
        <h1>Sign in</h1>
        <LoginForm loading={loading} error={error} onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
