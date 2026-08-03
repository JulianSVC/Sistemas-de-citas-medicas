import { useState } from 'react'
import { CheckCircle2, LogIn, Mail, ShieldCheck } from 'lucide-react'
import type { LoginPayload } from '../types/auth'

type LoginFormProps = {
  onSubmit: (payload: LoginPayload) => Promise<void>
  loading: boolean
  error: string | null
}

export function LoginForm({ onSubmit, loading, error }: LoginFormProps) {
  const [form, setForm] = useState<LoginPayload>({ email: 'ana.garcia@example.com', password: '123456' })

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    await onSubmit(form)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_32%),linear-gradient(135deg,_#020617_0%,_#0f172a_35%,_#111827_100%)] px-4 py-10 text-slate-100">
      <div className="relative w-full max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/70 shadow-[0_25px_80px_rgba(2,8,23,0.75)] backdrop-blur-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(45,212,191,0.16),_transparent_30%)]" />
        <div className="relative grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="bg-gradient-to-br from-cyan-600 via-sky-700 to-indigo-800 p-8 sm:p-10 lg:p-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.35em] text-cyan-50">
              <ShieldCheck size={16} />
              Portal del paciente
            </div>
            <h1 className="mt-6 max-w-xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Gestiona tus citas médicas con tranquilidad.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-cyan-50/90 sm:text-[15px]">
              Consulta tus próximos turnos, revisa el estado de tus consultas y accede a un resumen claro de tu historial.
            </p>

            <div className="mt-8 space-y-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-sm text-cyan-50 shadow-lg shadow-cyan-950/20">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <CheckCircle2 size={16} className="text-cyan-200" />
                Acceso rápido y seguro
              </div>
              <div className="space-y-2 pl-6 text-cyan-50/85">
                <p>Correo de prueba: ana.garcia@example.com</p>
                <p>Contraseña: 123456</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {['Recordatorios', 'Historial', 'Atención ágil'].map((item) => (
                <span key={item} className="rounded-full border border-white/20 bg-slate-950/20 px-3 py-1 text-xs font-medium text-cyan-50/90">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Iniciar sesión</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Bienvenido de nuevo</h2>
              <p className="mt-2 text-sm text-slate-400">Ingresa tus datos para continuar con tu experiencia médica.</p>
            </div>

            <label className="mb-4 block text-sm text-slate-300">
              Correo electrónico
              <div className="mt-2 flex items-center rounded-2xl border border-slate-700/80 bg-slate-800/70 px-3 py-3 transition focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/20">
                <Mail size={16} className="mr-2 text-slate-400" />
                <input
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  type="email"
                  placeholder="correo@ejemplo.com"
                  required
                />
              </div>
            </label>

            <label className="mb-5 block text-sm text-slate-300">
              Contraseña
              <div className="mt-2 flex items-center rounded-2xl border border-slate-700/80 bg-slate-800/70 px-3 py-3 transition focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/20">
                <ShieldCheck size={16} className="mr-2 text-slate-400" />
                <input
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
                  value={form.password}
                  onChange={(event) => setForm({ ...form, password: event.target.value })}
                  type="password"
                  placeholder="••••••"
                  required
                />
              </div>
            </label>

            {error ? <p className="mb-4 rounded-xl border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 px-4 py-3.5 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:translate-y-[-1px] hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <LogIn size={18} />
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
