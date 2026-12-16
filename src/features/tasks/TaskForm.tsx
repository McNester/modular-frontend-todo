import { useState, type FormEvent } from 'react'

type Props = {
  onAdd: (title: string) => void
}

export function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onAdd(title.trim())
    setTitle('')
  }

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="New task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit" disabled={!title.trim()}>
        Add
      </button>
    </form>
  )
}
