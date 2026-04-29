import { useState, useEffect } from 'react'
import { useProjects, useSkills, useContact } from './hooks'

/* ── 색상/타이포 상수 ──────────────────────────────────────────────────── */
const C = {
  bg: '#0a0e17',
  surface: '#111827',
  border: '#1e293b',
  accent: '#38bdf8',   // sky-400
  accent2: '#818cf8',  // indigo-400
  text: '#e2e8f0',
  muted: '#64748b',
  live: '#22c55e',
  dev: '#f59e0b',
}

/* ── 유틸 ─────────────────────────────────────────────────────────────── */
const statusLabel: Record<string, string> = { live: '배포중', dev: '개발중', archived: '완료' }
const statusColor: Record<string, string> = { live: C.live, dev: C.dev, archived: C.muted }

function Tag({ text }: { text: string }) {
  return (
    <span style={{
      fontSize: 11, padding: '2px 8px', borderRadius: 4,
      background: '#1e293b', color: C.accent, border: `1px solid ${C.border}`,
      fontFamily: 'monospace',
    }}>{text}</span>
  )
}

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: C.text, marginBottom: 4 }}>
        <span>{name}</span><span style={{ color: C.muted }}>{level}%</span>
      </div>
      <div style={{ height: 4, background: C.border, borderRadius: 2 }}>
        <div style={{ width: `${level}%`, height: '100%', background: `linear-gradient(90deg, ${C.accent}, ${C.accent2})`, borderRadius: 2, transition: 'width 1s ease' }} />
      </div>
    </div>
  )
}

/* ── Sections ────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 5vw' }}>
      <p style={{ color: C.accent, fontFamily: 'monospace', fontSize: 14, marginBottom: 16 }}>안녕하세요,</p>
      <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 700, color: C.text, lineHeight: 1.1, margin: '0 0 16px' }}>
        데이터로 말하는<br />
        <span style={{ color: C.accent }}>개발자</span>입니다
      </h1>
      <p style={{ color: C.muted, fontSize: 18, maxWidth: 560, lineHeight: 1.7, marginBottom: 40 }}>
        에너지 업계 마케팅 기획 + Python 데이터 분석 + 풀스택 개발.<br />
        데이터 파이프라인부터 ML 모델, 인터랙티브 대시보드까지 만듭니다.
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {['Python', 'FastAPI', 'React', 'BigQuery', 'Streamlit', 'XGBoost'].map(t => <Tag key={t} text={t} />)}
      </div>
    </section>
  )
}

function Projects() {
  const [cat, setCat] = useState<string | undefined>()
  const { projects, loading } = useProjects(cat)
  const cats = ['데이터 분석', '머신러닝', '데이터 엔지니어링', 'AI 크리에이티브']

  return (
    <section id="projects" style={{ padding: '80px 5vw' }}>
      <h2 style={{ color: C.text, fontSize: 32, fontWeight: 700, marginBottom: 8 }}>프로젝트</h2>
      <p style={{ color: C.muted, marginBottom: 32 }}>에너지 데이터 분석부터 AI 크리에이티브까지</p>

      {/* 카테고리 필터 */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
        <button onClick={() => setCat(undefined)} style={filterBtn(!cat)}>전체</button>
        {cats.map(c => (
          <button key={c} onClick={() => setCat(c)} style={filterBtn(cat === c)}>{c}</button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: C.muted }}>불러오는 중...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
          {projects.map(p => (
            <div key={p.id} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3 style={{ color: C.text, fontSize: 16, fontWeight: 600, margin: 0 }}>{p.title}</h3>
                <span style={{ fontSize: 11, color: statusColor[p.status], border: `1px solid ${statusColor[p.status]}`, padding: '2px 8px', borderRadius: 10, whiteSpace: 'nowrap' }}>
                  {statusLabel[p.status]}
                </span>
              </div>
              <p style={{ color: C.muted, fontSize: 13, lineHeight: 1.6, margin: 0 }}>{p.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {p.tags_list.map(t => <Tag key={t} text={t} />)}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
                {p.github_url && <a href={p.github_url} target="_blank" rel="noreferrer" style={linkBtn}>GitHub</a>}
                {p.demo_url && <a href={p.demo_url} target="_blank" rel="noreferrer" style={{ ...linkBtn, background: C.accent, color: '#0a0e17' }}>데모</a>}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function Skills() {
  const { grouped, loading } = useSkills()

  return (
    <section id="skills" style={{ padding: '80px 5vw', background: C.surface }}>
      <h2 style={{ color: C.text, fontSize: 32, fontWeight: 700, marginBottom: 40 }}>기술 스택</h2>
      {loading ? <p style={{ color: C.muted }}>불러오는 중...</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 32 }}>
          {Object.entries(grouped).map(([cat, skills]) => (
            <div key={cat}>
              <h3 style={{ color: C.accent, fontSize: 13, fontFamily: 'monospace', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1 }}>{cat}</h3>
              {skills.sort((a, b) => b.level - a.level).map(s => <SkillBar key={s.id} {...s} />)}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function Contact() {
  const { send, status, message } = useContact()
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return
    await send(form)
    if (status !== 'error') setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" style={{ padding: '80px 5vw' }}>
      <h2 style={{ color: C.text, fontSize: 32, fontWeight: 700, marginBottom: 8 }}>연락하기</h2>
      <p style={{ color: C.muted, marginBottom: 40 }}>프로젝트 협업이나 문의사항을 남겨주세요</p>
      <div style={{ maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {(['name', 'email'] as const).map(k => (
          <input key={k} value={form[k]} placeholder={k === 'name' ? '이름' : '이메일'}
            onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))}
            style={inputStyle} />
        ))}
        <textarea value={form.message} placeholder="메시지" rows={5}
          onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
          style={{ ...inputStyle, resize: 'vertical' }} />
        <button onClick={handleSubmit} disabled={status === 'loading'} style={{
          background: C.accent, color: '#0a0e17', border: 'none', borderRadius: 8,
          padding: '12px 24px', fontSize: 15, fontWeight: 600, cursor: 'pointer',
          opacity: status === 'loading' ? 0.6 : 1,
        }}>
          {status === 'loading' ? '전송 중...' : '메시지 보내기'}
        </button>
        {message && <p style={{ color: status === 'success' ? C.live : '#f87171', fontSize: 14 }}>{message}</p>}
      </div>
    </section>
  )
}

/* ── Styles ──────────────────────────────────────────────────────────── */
const filterBtn = (active: boolean): React.CSSProperties => ({
  padding: '6px 16px', borderRadius: 20, fontSize: 13, cursor: 'pointer',
  border: `1px solid ${active ? C.accent : C.border}`,
  background: active ? `${C.accent}22` : 'transparent',
  color: active ? C.accent : C.muted,
})

const linkBtn: React.CSSProperties = {
  padding: '6px 14px', borderRadius: 6, fontSize: 12, cursor: 'pointer',
  border: `1px solid ${C.border}`, background: 'transparent', color: C.muted,
  textDecoration: 'none',
}

const inputStyle: React.CSSProperties = {
  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8,
  padding: '12px 16px', color: C.text, fontSize: 14, outline: 'none', width: '100%',
  boxSizing: 'border-box',
}

/* ── Navbar ──────────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '0 5vw', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? `${C.bg}ee` : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? `1px solid ${C.border}` : 'none',
      transition: 'all 0.3s',
    }}>
      <span style={{ color: C.accent, fontFamily: 'monospace', fontWeight: 700 }}>경호.dev</span>
      <div style={{ display: 'flex', gap: 28 }}>
        {['projects', 'skills', 'contact'].map(id => (
          <a key={id} href={`#${id}`} style={{ color: C.muted, textDecoration: 'none', fontSize: 14 }}>
            {id === 'projects' ? '프로젝트' : id === 'skills' ? '기술' : '연락'}
          </a>
        ))}
      </div>
    </nav>
  )
}

/* ── App ─────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <div style={{ background: C.bg, minHeight: '100vh', fontFamily: '"Pretendard", "Noto Sans KR", sans-serif', color: C.text }}>
      <Navbar />
      <Hero />
      <Projects />
      <Skills />
      <Contact />
      <footer style={{ textAlign: 'center', padding: 32, color: C.muted, fontSize: 13, borderTop: `1px solid ${C.border}` }}>
        © 2025 경호. Built with React + FastAPI + Supabase
      </footer>
    </div>
  )
}
