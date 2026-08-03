import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createPatientAppointment, deletePatientAppointment, getPatientAppointments, getPatientSummary } from '../api/mockPatient'
import type { AppointmentInput } from '../types/appointments'

export function usePatientData() {
  const queryClient = useQueryClient()

  const appointmentsQuery = useQuery({
    queryKey: ['patient-appointments'],
    queryFn: getPatientAppointments,
  })

  const summaryQuery = useQuery({
    queryKey: ['patient-summary'],
    queryFn: getPatientSummary,
  })

  const createAppointmentMutation = useMutation({
    mutationFn: createPatientAppointment,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['patient-appointments'] }),
        queryClient.invalidateQueries({ queryKey: ['patient-summary'] }),
      ])
    },
  })

  const deleteAppointmentMutation = useMutation({
    mutationFn: deletePatientAppointment,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['patient-appointments'] }),
        queryClient.invalidateQueries({ queryKey: ['patient-summary'] }),
      ])
    },
  })

  const createAppointment = async (input: AppointmentInput) => {
    return createAppointmentMutation.mutateAsync(input)
  }

  const deleteAppointment = async (appointmentId: string) => {
    return deleteAppointmentMutation.mutateAsync(appointmentId)
  }

  return {
    appointments: appointmentsQuery.data ?? [],
    summary: summaryQuery.data ?? null,
    loading: appointmentsQuery.isPending || summaryQuery.isPending,
    createAppointment,
    deleteAppointment,
    creating: createAppointmentMutation.isPending,
    deleting: deleteAppointmentMutation.isPending,
  }
}
