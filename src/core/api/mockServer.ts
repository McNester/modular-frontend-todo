// Fake backend. Lives in memory and answers like a small REST API.

type Body = Record<string, string>

type Task = {
  id: number
  title: string
  status: string
}

let user = {
  username: 'demo',
  name: 'Demo User',
  email: 'demo@example.com',
}

let tasks: Task[] = [
  { id: 1, title: 'Set up repository', status: 'done' },
  { id: 2, title: 'Design architecture', status: 'done' },
  { id: 3, title: 'Build dashboard', status: 'in progress' },
  { id: 4, title: 'Write report', status: 'todo' },
]

let nextId = 5

export function handleRequest(method: string, url: string, body: Body): unknown {
  if (method === 'POST' && url === '/login') {
    if (body.username !== user.username || body.password !== 'demo') {
      throw new Error('Invalid username or password')
    }
    return { ...user }
  }

  if (method === 'PATCH' && url === '/profile') {
    user = { ...user, name: body.name, email: body.email }
    return { ...user }
  }

  if (method === 'GET' && url === '/tasks') {
    return tasks.map((t) => ({ ...t }))
  }

  if (method === 'POST' && url === '/tasks') {
    const task = { id: nextId++, title: body.title, status: 'todo' }
    tasks = [...tasks, task]
    return { ...task }
  }

  if (method === 'PATCH' && url.startsWith('/tasks/')) {
    const id = Number(url.split('/')[2])
    const task = tasks.find((t) => t.id === id)
    if (!task) {
      throw new Error('Task not found')
    }
    const updated = { ...task, status: body.status }
    tasks = tasks.map((t) => (t.id === id ? updated : t))
    return { ...updated }
  }

  if (method === 'GET' && url === '/stats') {
    return {
      total: tasks.length,
      todo: tasks.filter((t) => t.status === 'todo').length,
      inProgress: tasks.filter((t) => t.status === 'in progress').length,
      done: tasks.filter((t) => t.status === 'done').length,
    }
  }

  throw new Error(`Not found: ${method} ${url}`)
}
