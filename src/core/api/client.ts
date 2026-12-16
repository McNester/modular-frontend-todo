import { handleRequest } from './mockServer'

// Changed from the settings page to simulate network problems.
export const apiConfig = {
  delay: 500,
  failRequests: false,
}

function send<T>(method: string, url: string, body: object = {}): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (apiConfig.failRequests) {
        reject(new Error('Server error. Please try again.'))
        return
      }
      try {
        resolve(handleRequest(method, url, body as Record<string, string>) as T)
      } catch (error) {
        reject(error)
      }
    }, apiConfig.delay)
  })
}

export const api = {
  get: <T>(url: string) => send<T>('GET', url),
  post: <T>(url: string, body: object) => send<T>('POST', url, body),
  patch: <T>(url: string, body: object) => send<T>('PATCH', url, body),
}
