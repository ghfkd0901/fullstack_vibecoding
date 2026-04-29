from sqlalchemy.ext.asyncio import AsyncSession
from sqlmodel import select
from models.models import Project, ProjectCreate, ProjectRead
from typing import List, Optional


class ProjectService:

    @staticmethod
    async def get_all(session: AsyncSession, category: Optional[str] = None) -> List[ProjectRead]:
        query = select(Project).order_by(Project.sort_order, Project.year.desc())
        if category:
            query = query.where(Project.category == category)
        result = await session.execute(query)
        projects = result.scalars().all()
        return [ProjectRead.from_orm_with_tags(p) for p in projects]

    @staticmethod
    async def get_by_id(session: AsyncSession, project_id: int) -> Optional[Project]:
        result = await session.execute(select(Project).where(Project.id == project_id))
        return result.scalar_one_or_none()

    @staticmethod
    async def create(session: AsyncSession, data: ProjectCreate) -> Project:
        project = Project.model_validate(data)
        session.add(project)
        await session.flush()
        await session.refresh(project)
        return project

    @staticmethod
    async def delete(session: AsyncSession, project_id: int) -> bool:
        project = await ProjectService.get_by_id(session, project_id)
        if not project:
            return False
        await session.delete(project)
        return True
