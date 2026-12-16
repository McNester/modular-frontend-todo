import { api } from '../../core/api/client'

export type Stats = {
  total: number
  todo: number
  inProgress: number
  done: number
}

export function getStats() {
  return api.get<Stats>('/stats')
}
