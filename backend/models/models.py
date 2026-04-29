from sqlmodel import SQLModel, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum


class ProjectStatus(str, Enum):
    live = "live"
    dev = "dev"
    archived = "archived"


# ── Project ─────────────────────────────────────────────────────────────
class ProjectBase(SQLModel):
    title: str = Field(min_length=1, max_length=200)
    description: str = Field(min_length=1, max_length=2000)
    tags: str = Field(description="콤마 구분 태그 문자열")  # 'Python,FastAPI,React'
    category: str = Field(max_length=100)
    status: ProjectStatus = ProjectStatus.dev
    github_url: Optional[str] = Field(default=None, max_length=500)
    demo_url: Optional[str] = Field(default=None, max_length=500)
    year: int = Field(ge=2000, le=2100)
    sort_order: int = Field(default=0)


class Project(ProjectBase, table=True):
    __tablename__ = "projects"
    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class ProjectCreate(ProjectBase):
    pass


class ProjectRead(ProjectBase):
    id: int
    created_at: datetime
    tags_list: List[str] = []

    @classmethod
    def from_orm_with_tags(cls, project: Project) -> "ProjectRead":
        data = project.model_dump()
        data["tags_list"] = [t.strip() for t in project.tags.split(",") if t.strip()]
        return cls(**data)


# ── Skill ────────────────────────────────────────────────────────────────
class SkillBase(SQLModel):
    name: str = Field(max_length=100)
    level: int = Field(ge=0, le=100, description="숙련도 0-100")
    category: str = Field(max_length=100, description="Python, SQL, ML, 기타")
    sort_order: int = Field(default=0)


class Skill(SkillBase, table=True):
    __tablename__ = "skills"
    id: Optional[int] = Field(default=None, primary_key=True)


class SkillRead(SkillBase):
    id: int


# ── Contact ──────────────────────────────────────────────────────────────
class ContactBase(SQLModel):
    name: str = Field(min_length=1, max_length=100)
    email: str = Field(min_length=5, max_length=200)
    message: str = Field(min_length=10, max_length=3000)


class Contact(ContactBase, table=True):
    __tablename__ = "contacts"
    id: Optional[int] = Field(default=None, primary_key=True)
    is_read: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)


class ContactCreate(ContactBase):
    pass


class ContactRead(ContactBase):
    id: int
    is_read: bool
    created_at: datetime
