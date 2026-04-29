from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlmodel import select
from core.database import get_session
from models.models import Contact, ContactCreate, ContactRead, Skill, SkillRead
from typing import List

# ── Contact ──────────────────────────────────────────────────────────────
contact_router = APIRouter(prefix="/contact", tags=["contact"])


@contact_router.post("/", response_model=ContactRead, status_code=201)
async def send_message(data: ContactCreate, session: AsyncSession = Depends(get_session)):
    """방문자 메시지 저장"""
    contact = Contact.model_validate(data)
    session.add(contact)
    await session.flush()
    await session.refresh(contact)
    return contact


@contact_router.get("/", response_model=List[ContactRead])
async def list_messages(session: AsyncSession = Depends(get_session)):
    """수신된 메시지 목록 (관리자용)"""
    result = await session.execute(
        select(Contact).order_by(Contact.created_at.desc())
    )
    return result.scalars().all()


# ── Skills ────────────────────────────────────────────────────────────────
skills_router = APIRouter(prefix="/skills", tags=["skills"])


@skills_router.get("/", response_model=List[SkillRead])
async def list_skills(session: AsyncSession = Depends(get_session)):
    result = await session.execute(
        select(Skill).order_by(Skill.category, Skill.sort_order)
    )
    return result.scalars().all()
