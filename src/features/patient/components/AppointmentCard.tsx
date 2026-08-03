import { CalendarDays, Clock3, MapPin, Trash2 } from 'lucide-react'
import { formatDate, getStatusClasses } from '../../../shared/lib/utils'
import type { Appointment } from '../types/appointments'

type AppointmentCardProps = {
  appointment: Appointment
  onDelete: (appointmentId: string) => Promise<unknown> | unknown
}

export function AppointmentCard({ appointment, onDelete }: AppointmentCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">{appointment.doctor}</p>
          <p className="text-sm text-slate-500">{appointment.specialty}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(appointment.status)}`}>
            {appointment.status}
          </span>
          <button
            type="button"
            onClick={() => {
              const confirmed = window.confirm(`¿Deseas eliminar la cita con ${appointment.doctor} para el ${formatDate(appointment.date)}?`)
              if (confirmed) {
                void onDelete(appointment.id)
              }
            }}
            className="rounded-full border border-rose-200 p-2 text-rose-600 transition hover:bg-rose-50"
            aria-label={`Eliminar cita con ${appointment.doctor}`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <CalendarDays size={16} />
          <span>{formatDate(appointment.date)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock3 size={16} />
          <span>{appointment.time}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={16} />
          <span>{appointment.location}</span>
        </div>
      </div>
    </article>
  )
}
