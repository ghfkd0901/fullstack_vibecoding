from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from core.config import get_settings
from core.database import init_db
from api.routes.projects import router as projects_router
from api.routes.misc import contact_router, skills_router

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    if settings.is_dev:
        await init_db()
    yield


app = FastAPI(
    title="포트폴리오 API",
    description="경호의 개발자 포트폴리오 백엔드 API",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs" if settings.is_dev else None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(projects_router, prefix="/api")
app.include_router(contact_router, prefix="/api")
app.include_router(skills_router, prefix="/api")


@app.get("/api/health")
async def health_check():
    return {"status": "ok", "env": settings.environment}
