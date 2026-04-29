# 포트폴리오 풀스택 프로젝트

**React + FastAPI + Supabase (PostgreSQL) + SQLModel**

## 📁 프로젝트 구조

```
portfolio/
├── backend/
│   ├── main.py               # FastAPI 앱 진입점
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .env.example          # → .env로 복사 후 값 채우기
│   ├── core/
│   │   ├── config.py         # pydantic-settings 환경변수
│   │   └── database.py       # async 엔진 + 세션
│   ├── models/
│   │   └── models.py         # SQLModel 테이블 정의
│   ├── services/
│   │   └── project_service.py
│   └── api/routes/
│       ├── projects.py        # GET/POST/DELETE /api/projects
│       └── misc.py            # /api/contact, /api/skills
├── frontend/
│   ├── src/
│   │   ├── App.tsx            # 메인 컴포넌트 (Hero/Projects/Skills/Contact)
│   │   ├── hooks/index.ts     # useProjects, useSkills, useContact
│   │   └── lib/api.ts         # fetch 래퍼 + 타입
│   ├── vite.config.ts
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── supabase_seed.sql          # 초기 데이터 SQL
```

## 🚀 빠른 시작

### 1. Supabase 프로젝트 설정

1. [supabase.com](https://supabase.com) → 새 프로젝트 생성
2. **SQL Editor** → `supabase_seed.sql` 내용 실행 (테이블 + 초기 데이터)
3. **Settings > API** 에서 URL, anon key, service role key 복사

### 2. 백엔드 환경변수 설정

```bash
cd backend
cp .env.example .env
# .env 파일 열어서 Supabase 값 채우기
```

### 3. 로컬 실행 (Docker)

```bash
# 프로젝트 루트에서
docker-compose up --build
```

- 프론트엔드: http://localhost:5173
- 백엔드 API: http://localhost:8000
- Swagger 문서: http://localhost:8000/docs

### 4. 로컬 실행 (직접)

**백엔드:**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**프론트엔드:**
```bash
cd frontend
npm install
npm run dev
```

## 🗄️ API 엔드포인트

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | /api/projects/ | 프로젝트 목록 (category 필터 가능) |
| GET | /api/projects/{id} | 프로젝트 상세 |
| POST | /api/projects/ | 프로젝트 추가 |
| DELETE | /api/projects/{id} | 프로젝트 삭제 |
| GET | /api/skills/ | 기술 목록 |
| POST | /api/contact/ | 메시지 전송 |
| GET | /api/health | 헬스체크 |

## 🔧 기술 스택

| 영역 | 기술 |
|------|------|
| Frontend | React 18, TypeScript, Vite |
| Backend | FastAPI, Python 3.12, uvicorn |
| ORM | SQLModel (Pydantic v2 기반) |
| Database | Supabase (PostgreSQL) |
| 인증 | Supabase Auth (추후 확장) |
| 배포 | Docker Compose / Vercel(FE) + Railway(BE) |

## 📦 배포 (권장)

- **Frontend** → Vercel (GitHub 연동, `VITE_API_URL` 환경변수 설정)
- **Backend** → Railway 또는 Fly.io (`DATABASE_URL` 등 환경변수 설정)
- **Database** → Supabase (이미 클라우드)
