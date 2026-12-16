import { useCallback, useEffect, useReducer } from 'react'

type Status = 'loading' | 'success' | 'error'

type State<T> = {
  status: Status
  data: T | null
  error: string | null
}

type Action<T> =
  | { type: 'start' }
  | { type: 'success'; data: T }
  | { type: 'error'; error: string }

function reducer<T>(state: State<T>, action: Action<T>): State<T> {
  switch (action.type) {
    case 'start':
      return { ...state, status: 'loading', error: null }
    case 'success':
      return { status: 'success', data: action.data, error: null }
    case 'error':
      return { ...state, status: 'error', error: action.error }
  }
}

// Runs an async function on mount and keeps track of its loading, success and error states.
// The function must be stable (defined outside the component or wrapped in useCallback).
export function useAsync<T>(fn: () => Promise<T>) {
  const [state, dispatch] = useReducer(reducer<T>, {
    status: 'loading',
    data: null,
    error: null,
  })

  const run = useCallback(() => {
    dispatch({ type: 'start' })
    fn()
      .then((data) => dispatch({ type: 'success', data }))
      .catch((error: Error) => dispatch({ type: 'error', error: error.message }))
  }, [fn])

  useEffect(() => {
    run()
  }, [run])

  return { ...state, reload: run }
}
