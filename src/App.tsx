import { useMemo, useState } from 'react'
import { LoginForm } from './features/auth/components/LoginForm'
import { useAuth } from './features/auth/hooks/useAuth'
import { Dashboard } from './features/patient/components/Dashboard'
import './App.css'

function App() {
  const { isAuthenticated, login, logout, user, isPending, error: authError } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const handleLogin = async (payload: { email: string; password: string }) => {
    setError(null)
    try {
      await login(payload)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error inesperado')
    }
  }

  const header = useMemo(
    () => (
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Sistema de Citas</p>
          <h2 className="text-lg font-semibold text-slate-900">Portal del paciente</h2>
        </div>
        {isAuthenticated ? (
          <button
            type="button"
            onClick={logout}
            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Cerrar sesión
          </button>
        ) : null}
      </header>
    ),
    [isAuthenticated, logout],
  )

  if (!isAuthenticated) {
    return <LoginForm onSubmit={handleLogin} loading={isPending} error={authError ?? error} />
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {header}
      <div className="px-2 py-4 sm:px-4 lg:px-6">
        <Dashboard />
      </div>
      <div className="px-4 pb-8 text-center text-sm text-slate-500">
        Sesión activa para {user?.name}
      </div>
    </div>
  )
}

export default App
