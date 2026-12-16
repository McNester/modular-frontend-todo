import { api } from '../../core/api/client'

export type TaskStatus = 'todo' | 'in progress' | 'done'

export type Task = {
  id: number
  title: string
  status: TaskStatus
}

export function getTasks() {
  return api.get<Task[]>('/tasks')
}

export function createTask(title: string) {
  return api.post<Task>('/tasks', { title })
}

export function updateTaskStatus(id: number, status: TaskStatus) {
  return api.patch<Task>(`/tasks/${id}`, { status })
}
