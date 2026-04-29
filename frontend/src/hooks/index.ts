import { useState, useEffect } from 'react'
import { api, type Project, type Skill } from '../lib/api'

// ── useProjects ──────────────────────────────────────────────────────────
export function useProjects(category?: string) {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    api.projects.list(category)
      .then(setProjects)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [category])

  return { projects, loading, error }
}

// ── useSkills ────────────────────────────────────────────────────────────
export function useSkills() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.skills.list()
      .then(setSkills)
      .finally(() => setLoading(false))
  }, [])

  // 카테고리별 그룹화
  const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {})

  return { skills, grouped, loading }
}

// ── useContact ────────────────────────────────────────────────────────────
export function useContact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const send = async (data: { name: string; email: string; message: string }) => {
    setStatus('loading')
    try {
      await api.contact.send(data)
      setStatus('success')
      setMessage('메시지가 전송되었습니다!')
    } catch (e: any) {
      setStatus('error')
      setMessage(e.message ?? '전송 실패. 다시 시도해주세요.')
    }
  }

  return { send, status, message }
}
