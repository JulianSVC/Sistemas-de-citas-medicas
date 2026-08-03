import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { loginMock } from '../api/mockAuth'
import type { AuthState, LoginPayload, User } from '../types/auth'

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
  })

  const loginMutation = useMutation<User, Error, LoginPayload>({
    mutationFn: loginMock,
    onSuccess: (user) => {
      setAuthState({ user, isAuthenticated: true })
    },
    onError: () => {
      setAuthState({ user: null, isAuthenticated: false })
    },
  })

  const login = async (payload: LoginPayload) => {
    return loginMutation.mutateAsync(payload)
  }

  const logout = () => {
    setAuthState({ user: null, isAuthenticated: false })
  }

  return {
    ...authState,
    login,
    logout,
    isPending: loginMutation.isPending,
    error: loginMutation.error?.message ?? null,
  }
}
