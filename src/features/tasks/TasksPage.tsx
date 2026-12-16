import { ErrorMessage } from '../../shared/components/ErrorMessage'
import { Loader } from '../../shared/components/Loader'
import { Page } from '../../shared/components/Page'
import { TaskForm } from './TaskForm'
import { TaskList } from './TaskList'
import { useTasks } from './useTasks'

export function TasksPage() {
  const { tasks, loading, error, actionError, reload, addTask, advanceTask } = useTasks()

  return (
    <Page title="Tasks">
      <TaskForm onAdd={addTask} />
      {actionError && <ErrorMessage message={actionError} />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {loading && !tasks && <Loader />}
      {tasks && <TaskList tasks={tasks} onAdvance={advanceTask} />}
      <p className="muted">Click a status to move the task forward.</p>
    </Page>
  )
}
