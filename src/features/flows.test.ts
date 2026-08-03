import { describe, expect, it, vi } from 'vitest'

describe('flujo de login y creación de cita', () => {
  it('inicia sesión con el usuario mock y crea una cita nueva', async () => {
    vi.resetModules()

    const { loginMock } = await import('./auth/api/mockAuth')
    const { createPatientAppointment, getPatientAppointments } = await import('./patient/api/mockPatient')

    const user = await loginMock({
      email: 'ana.garcia@example.com',
      password: '123456',
    })

    expect(user.name).toBe('Ana García')
    expect(user.role).toBe('patient')

    const appointmentsBefore = (await getPatientAppointments()).length
    const createdAppointment = await createPatientAppointment({
      doctor: 'Dra. Marta López',
      specialty: 'Pediatría',
      date: '2026-09-15',
      time: '16:30',
      location: 'Clínica Este',
    })

    const appointmentsAfter = await getPatientAppointments()

    expect(createdAppointment.status).toBe('Pendiente')
    expect(createdAppointment.doctor).toBe('Dra. Marta López')
    expect(appointmentsAfter.length).toBe(appointmentsBefore + 1)
    expect(appointmentsAfter[0].id).toBe(createdAppointment.id)
  })
})
