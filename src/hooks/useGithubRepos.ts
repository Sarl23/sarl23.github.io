import { useEffect, useState } from 'react'

export type Repo = {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  fork: boolean
  archived: boolean
  pushed_at: string
}

type State = { status: 'loading' } | { status: 'error' } | { status: 'success'; repos: Repo[] }

const CACHE_TTL_MS = 60 * 60 * 1000

const cacheKey = (user: string) => `github-repos:${user}`

function readCache(user: string): Repo[] | null {
  try {
    const cached = sessionStorage.getItem(cacheKey(user))
    if (!cached) return null
    const { savedAt, repos } = JSON.parse(cached) as { savedAt: number; repos: Repo[] }
    return Date.now() - savedAt < CACHE_TTL_MS ? repos : null
  } catch {
    return null
  }
}

export function useGithubRepos(user: string, limit: number, excluded: string[]): State {
  const [state, setState] = useState<State>(() => {
    const repos = readCache(user)
    return repos ? { status: 'success', repos } : { status: 'loading' }
  })
  const needsFetch = state.status === 'loading'

  useEffect(() => {
    if (!needsFetch) return
    const controller = new AbortController()

    fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<Repo[]>
      })
      .then((repos) => {
        try {
          sessionStorage.setItem(cacheKey(user), JSON.stringify({ savedAt: Date.now(), repos }))
        } catch {
          // Storage can be blocked or full; the cache is optional.
        }
        setState({ status: 'success', repos })
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          console.error('Failed to load GitHub repos', error)
          setState({ status: 'error' })
        }
      })

    return () => controller.abort()
  }, [user, needsFetch])

  if (state.status !== 'success') return state
  const skip = new Set(excluded.map((name) => name.toLowerCase()))
  const repos = state.repos
    .filter((repo) => !repo.fork && !repo.archived && !skip.has(repo.name.toLowerCase()))
    .slice(0, limit)
  return { status: 'success', repos }
}
