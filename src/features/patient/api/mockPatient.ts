import type { Appointment, AppointmentInput, PatientSummary } from '../types/appointments'

const appointments: Appointment[] = [
  {
    id: 'c-001',
    doctor: 'Dra. Lucia Torres',
    specialty: 'Cardiología',
    date: '2026-08-10',
    time: '09:30',
    status: 'Confirmada',
    location: 'Clínica Norte - Piso 2',
  },
  {
    id: 'c-002',
    doctor: 'Dr. Miguel Ríos',
    specialty: 'Dermatología',
    date: '2026-08-14',
    time: '15:00',
    status: 'Pendiente',
    location: 'Centro Médico Sur',
  },
  {
    id: 'c-003',
    doctor: 'Dra. Paula Ruiz',
    specialty: 'Control general',
    date: '2026-07-24',
    time: '11:00',
    status: 'Cancelada',
    location: 'Clínica Norte - Piso 1',
  },
]

export async function getPatientAppointments(): Promise<Appointment[]> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return appointments
}

export async function getPatientSummary(): Promise<PatientSummary> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return {
    nextAppointment: appointments[0],
    completedVisits: 6,
    pendingActions: 2,
  }
}

export async function createPatientAppointment(input: AppointmentInput): Promise<Appointment> {
  await new Promise((resolve) => setTimeout(resolve, 600))

  const newAppointment: Appointment = {
    id: `c-${appointments.length + 1}`,
    ...input,
    status: 'Pendiente',
  }

  appointments.unshift(newAppointment)
  return newAppointment
}

export async function deletePatientAppointment(appointmentId: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  const index = appointments.findIndex((appointment) => appointment.id === appointmentId)
  if (index >= 0) {
    appointments.splice(index, 1)
  }
}
