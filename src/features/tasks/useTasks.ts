import { useState } from 'react'
import { useAsync } from '../../shared/hooks/useAsync'
import { createTask, getTasks, updateTaskStatus, type Task, type TaskStatus } from './tasksApi'

const nextStatus: Record<TaskStatus, TaskStatus> = {
  todo: 'in progress',
  'in progress': 'done',
  done: 'todo',
}

export function useTasks() {
  const { status, data, error, reload } = useAsync(getTasks)
  const [actionError, setActionError] = useState<string | null>(null)

  async function addTask(title: string) {
    setActionError(null)
    try {
      await createTask(title)
      reload()
    } catch (e) {
      setActionError((e as Error).message)
    }
  }

  async function advanceTask(task: Task) {
    setActionError(null)
    try {
      await updateTaskStatus(task.id, nextStatus[task.status])
      reload()
    } catch (e) {
      setActionError((e as Error).message)
    }
  }

  return {
    tasks: data,
    loading: status === 'loading',
    error,
    actionError,
    reload,
    addTask,
    advanceTask,
  }
}
