import { CalendarCheck2, ClipboardList, Stethoscope } from 'lucide-react'
import { usePatientData } from '../hooks/usePatientData'
import { AppointmentCard } from './AppointmentCard'
import { CreateAppointmentForm } from './CreateAppointmentForm'

export function Dashboard() {
  const { appointments, summary, loading, createAppointment, deleteAppointment, creating } = usePatientData()

  if (loading || !summary) {
    return (
      <div className="min-h-screen bg-slate-100 p-4 text-slate-700 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-white p-6 shadow-sm">Cargando información...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 text-slate-700 sm:p-6 lg:p-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="rounded-3xl bg-slate-900 p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Panel del paciente</p>
              <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Hola, Ana. Tu salud en un solo lugar.</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                Revisa tus próximas consultas, el estado de tus citas y las acciones pendientes de forma rápida y clara.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-800/70 px-4 py-3">
              <p className="text-sm text-slate-400">Próxima cita</p>
              <p className="mt-1 text-lg font-semibold">{summary.nextAppointment.doctor}</p>
              <p className="text-sm text-slate-300">{summary.nextAppointment.date} · {summary.nextAppointment.time}</p>
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-cyan-100 p-2 text-cyan-700"><CalendarCheck2 size={20} /></div>
              <div>
                <p className="text-sm text-slate-500">Próxima cita</p>
                <p className="text-xl font-semibold text-slate-900">{summary.nextAppointment.date}</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-100 p-2 text-emerald-700"><ClipboardList size={20} /></div>
              <div>
                <p className="text-sm text-slate-500">Visitas completadas</p>
                <p className="text-xl font-semibold text-slate-900">{summary.completedVisits}</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-amber-100 p-2 text-amber-700"><Stethoscope size={20} /></div>
              <div>
                <p className="text-sm text-slate-500">Acciones pendientes</p>
                <p className="text-xl font-semibold text-slate-900">{summary.pendingActions}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Citas programadas</h2>
                <p className="text-sm text-slate-500">Estado actualizado de tus próximas consultas</p>
              </div>
            </div>
            <div className="grid gap-3">
              {appointments.map((appointment) => (
                <AppointmentCard key={appointment.id} appointment={appointment} onDelete={deleteAppointment} />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <CreateAppointmentForm onSubmit={createAppointment} submitting={creating} />

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Resumen rápido</h2>
              <p className="mt-2 text-sm text-slate-500">Todo lo que necesitas saber hoy.</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-600">
                <li className="rounded-2xl bg-slate-50 p-3">Tu próxima cita está confirmada con la doctora de cardiología.</li>
                <li className="rounded-2xl bg-slate-50 p-3">Tienes 2 acciones pendientes: confirmar laboratorio y revisar resultados.</li>
                <li className="rounded-2xl bg-slate-50 p-3">Tu historial muestra 6 consultas completadas en los últimos 12 meses.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
