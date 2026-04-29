const BASE = (import.meta as any).env?.VITE_API_URL ?? 'http://localhost:8000/api'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail ?? `API 오류 ${res.status}`)
  }
  return res.json()
}

export const api = {
  projects: {
    list: (category?: string) =>
      request<Project[]>(`/projects/${category ? `?category=${category}` : ''}`),
    get: (id: number) => request<Project>(`/projects/${id}`),
  },
  skills: {
    list: () => request<Skill[]>('/skills/'),
  },
  contact: {
    send: (data: ContactPayload) =>
      request<Contact>('/contact/', { method: 'POST', body: JSON.stringify(data) }),
  },
}

// ── Types (프론트엔드용) ──────────────────────────────────────────────
export interface Project {
  id: number
  title: string
  description: string
  tags: string
  tags_list: string[]
  category: string
  status: 'live' | 'dev' | 'archived'
  github_url?: string
  demo_url?: string
  year: number
}

export interface Skill {
  id: number
  name: string
  level: number
  category: string
}

export interface ContactPayload {
  name: string
  email: string
  message: string
}

export interface Contact extends ContactPayload {
  id: number
  is_read: boolean
  created_at: string
}
