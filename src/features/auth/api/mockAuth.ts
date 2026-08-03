import type { LoginPayload, User } from '../types/auth'

const mockUser: User = {
  id: 'p-1001',
  name: 'Ana García',
  email: 'ana.garcia@example.com',
  phone: '+57 300 123 4567',
  role: 'patient',
  avatar: 'AG',
}

export async function loginMock(payload: LoginPayload): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, 600))

  if (payload.email === mockUser.email && payload.password === '123456') {
    return mockUser
  }

  throw new Error('Credenciales inválidas')
}
