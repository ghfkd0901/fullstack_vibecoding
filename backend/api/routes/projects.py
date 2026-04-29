from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from core.database import get_session
from models.models import ProjectCreate, ProjectRead
from services.project_service import ProjectService
from typing import List, Optional

router = APIRouter(prefix="/projects", tags=["projects"])


@router.get("/", response_model=List[ProjectRead])
async def list_projects(
    category: Optional[str] = Query(default=None, description="카테고리 필터"),
    session: AsyncSession = Depends(get_session),
):
    return await ProjectService.get_all(session, category=category)


@router.get("/{project_id}", response_model=ProjectRead)
async def get_project(project_id: int, session: AsyncSession = Depends(get_session)):
    project = await ProjectService.get_by_id(session, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="프로젝트를 찾을 수 없습니다")
    return ProjectRead.from_orm_with_tags(project)


@router.post("/", response_model=ProjectRead, status_code=201)
async def create_project(data: ProjectCreate, session: AsyncSession = Depends(get_session)):
    project = await ProjectService.create(session, data)
    return ProjectRead.from_orm_with_tags(project)


@router.delete("/{project_id}", status_code=204)
async def delete_project(project_id: int, session: AsyncSession = Depends(get_session)):
    deleted = await ProjectService.delete(session, project_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="프로젝트를 찾을 수 없습니다")
