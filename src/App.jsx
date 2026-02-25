import { useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

export default function App() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setIsLoading(true)

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      const payload = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(payload.message || 'Login failed. Check your credentials.')
      }

      const token = payload.token || payload.jwt || payload.accessToken

      if (!token) {
        throw new Error('No JWT token returned by backend.')
      }

      localStorage.setItem('jwtToken', token)
      setSuccess('Login successful. JWT token saved to localStorage as "jwtToken".')
      setForm({ username: '', password: '' })
    } catch (submitError) {
      setError(submitError.message || 'Unexpected error occurred while logging in.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Sign in</h1>
        <p className="subtitle">Spring Boot JWT Authentication</p>

        <form onSubmit={handleSubmit} className="form">
          <label htmlFor="username">Username / Email</label>
          <input
            id="username"
            name="username"
            type="text"
            value={form.username}
            onChange={handleChange}
            placeholder="john@example.com"
            autoComplete="username"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            autoComplete="current-password"
            required
          />

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Signing in…' : 'Login'}
          </button>
        </form>

        {error ? <p className="message error">{error}</p> : null}
        {success ? <p className="message success">{success}</p> : null}

        <p className="hint">
          Configure backend URL with <code>VITE_API_BASE_URL</code>. Current: <code>{API_BASE_URL}</code>
        </p>
      </section>
    </main>
  )
}
