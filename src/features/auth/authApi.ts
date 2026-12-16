import { api } from '../../core/api/client'

export type User = {
  username: string
  name: string
  email: string
}

export function login(username: string, password: string) {
  return api.post<User>('/login', { username, password })
}

export function updateProfile(name: string, email: string) {
  return api.patch<User>('/profile', { name, email })
}
