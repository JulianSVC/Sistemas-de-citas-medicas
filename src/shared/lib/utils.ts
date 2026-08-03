export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function getStatusClasses(status: string) {
  switch (status) {
    case 'Confirmada':
      return 'bg-emerald-100 text-emerald-700'
    case 'Pendiente':
      return 'bg-amber-100 text-amber-700'
    case 'Cancelada':
      return 'bg-rose-100 text-rose-700'
    default:
      return 'bg-slate-100 text-slate-700'
  }
}
