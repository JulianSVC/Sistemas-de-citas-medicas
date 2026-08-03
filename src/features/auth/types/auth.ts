export type User = {
  id: string
  name: string
  email: string
  phone: string
  role: 'patient'
  avatar: string
}

export type LoginPayload = {
  email: string
  password: string
}

export type AuthState = {
  user: User | null
  isAuthenticated: boolean
}
