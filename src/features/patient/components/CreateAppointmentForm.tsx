import { useState } from 'react'
import type { AppointmentInput } from '../types/appointments'

type CreateAppointmentFormProps = {
  onSubmit: (payload: AppointmentInput) => Promise<unknown> | unknown
  submitting?: boolean
}

const initialForm: AppointmentInput = {
  doctor: 'Dra. Sofía Méndez',
  specialty: 'Medicina general',
  date: '2026-08-20',
  time: '10:00',
  location: 'Clínica Norte - Piso 3',
}

export function CreateAppointmentForm({ onSubmit, submitting = false }: CreateAppointmentFormProps) {
  const [form, setForm] = useState<AppointmentInput>(initialForm)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    await onSubmit(form)
    setForm(initialForm)
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Crear nueva cita</h3>
        <p className="text-sm text-slate-500">Reserva un turno de forma rápida con datos mock.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm text-slate-600">
          <span className="mb-2 block font-medium">Profesional</span>
          <input
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none ring-0"
            value={form.doctor}
            onChange={(event) => setForm({ ...form, doctor: event.target.value })}
            required
          />
        </label>

        <label className="text-sm text-slate-600">
          <span className="mb-2 block font-medium">Especialidad</span>
          <input
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none ring-0"
            value={form.specialty}
            onChange={(event) => setForm({ ...form, specialty: event.target.value })}
            required
          />
        </label>

        <label className="text-sm text-slate-600">
          <span className="mb-2 block font-medium">Fecha</span>
          <input
            type="date"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none ring-0"
            value={form.date}
            onChange={(event) => setForm({ ...form, date: event.target.value })}
            required
          />
        </label>

        <label className="text-sm text-slate-600">
          <span className="mb-2 block font-medium">Hora</span>
          <input
            type="time"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none ring-0"
            value={form.time}
            onChange={(event) => setForm({ ...form, time: event.target.value })}
            required
          />
        </label>

        <label className="text-sm text-slate-600 md:col-span-2">
          <span className="mb-2 block font-medium">Lugar</span>
          <input
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none ring-0"
            value={form.location}
            onChange={(event) => setForm({ ...form, location: event.target.value })}
            required
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 rounded-xl bg-cyan-600 px-4 py-2 font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? 'Creando...' : 'Crear cita'}
      </button>
    </form>
  )
}
