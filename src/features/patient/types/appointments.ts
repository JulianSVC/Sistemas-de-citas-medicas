export type AppointmentStatus = 'Confirmada' | 'Pendiente' | 'Cancelada'

export type Appointment = {
  id: string
  doctor: string
  specialty: string
  date: string
  time: string
  status: AppointmentStatus
  location: string
}

export type AppointmentInput = Omit<Appointment, 'id' | 'status'>

export type PatientSummary = {
  nextAppointment: Appointment
  completedVisits: number
  pendingActions: number
}
