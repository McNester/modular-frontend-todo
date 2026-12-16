import type { Task } from './tasksApi'

type Props = {
  tasks: Task[]
  onAdvance: (task: Task) => void
}

export function TaskList({ tasks, onAdvance }: Props) {
  if (tasks.length === 0) {
    return <p className="muted">No tasks yet</p>
  }

  return (
    <ul className="list">
      {tasks.map((task) => (
        <li key={task.id}>
          <span>{task.title}</span>
          <button className="link" onClick={() => onAdvance(task)}>
            {task.status}
          </button>
        </li>
      ))}
    </ul>
  )
}
