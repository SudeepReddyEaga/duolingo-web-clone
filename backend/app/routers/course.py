from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import date

from app.db.database import get_db
from app.models.user import User, UserSkillProgress, UserLessonProgress, DailyActivity
from app.models.course import Course, Unit, Skill, Lesson, Exercise
from app.services.course_service import get_learning_path, get_lesson
from app.core.security import get_current_user_optional

router = APIRouter(prefix="/api/courses", tags=["courses"])

class SubmitLessonRequest(BaseModel):
    xp_earned: int = 10
    hearts_lost: int = 0
    completed: bool = True

@router.get("")
def list_courses(db: Session = Depends(get_db)):
    courses = db.query(Course).all()
    flags = {
        "es": "🇪🇸", "en": "🇬🇧", "hi": "🇮🇳", "te": "🇮🇳",
        "fr": "🇫🇷", "de": "🇩🇪", "ja": "🇯🇵", "ko": "🇰🇷",
        "it": "🇮🇹", "chess": "♟️", "math": "📐"
    }
    return [
        {
            "id": c.id,
            "title": c.title,
            "description": c.description,
            "language_pair": c.language_pair,
            "flag": flags.get(c.language_pair, "🌐")
        }
        for c in courses
    ]

@router.get("/path")
def get_path(
    language: str = "es",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user_optional)
):
    user_id = current_user.id if current_user else 1
    path = get_learning_path(db, user_id=user_id, language=language)
    if not path:
        raise HTTPException(status_code=404, detail="No course available")
    return path

@router.get("/lessons/{lesson_id}")
def get_lesson_details(lesson_id: int, db: Session = Depends(get_db)):
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")
    
    exercises = db.query(Exercise).filter(Exercise.lesson_id == lesson_id).order_by(Exercise.order_index).all()
    
    return {
        "id": lesson.id,
        "title": lesson.title,
        "skill_id": lesson.skill_id,
        "xp_reward": lesson.xp_reward,
        "exercises": [
            {
                "id": ex.id,
                "type": ex.type,
                "question": ex.question,
                "correct_answer": ex.correct_answer,
                "options": ex.options,
                "metadata": ex.metadata_,
                "order_index": ex.order_index,
                "xp_value": ex.xp_value,
            }
            for ex in exercises
        ]
    }

@router.post("/lessons/{lesson_id}/submit")
def submit_lesson(
    lesson_id: int,
    payload: SubmitLessonRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user_optional)
):
    if not current_user:
        raise HTTPException(status_code=401, detail="User not found")
    
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")

    # Update user XP & hearts
    current_user.total_xp += payload.xp_earned
    current_user.hearts = max(0, min(5, current_user.hearts - payload.hearts_lost))
    
    # Update daily activity
    today = date.today()
    if current_user.last_activity_date != today:
        current_user.streak = (current_user.streak or 0) + 1
        current_user.last_activity_date = today

    daily = db.query(DailyActivity).filter(DailyActivity.user_id == current_user.id, DailyActivity.date == today).first()
    if daily:
        daily.xp_earned += payload.xp_earned
    else:
        db.add(DailyActivity(user_id=current_user.id, date=today, xp_earned=payload.xp_earned))

    # Mark lesson complete
    lesson_prog = db.query(UserLessonProgress).filter(
        UserLessonProgress.user_id == current_user.id,
        UserLessonProgress.lesson_id == lesson_id
    ).first()

    if not lesson_prog:
        lesson_prog = UserLessonProgress(user_id=current_user.id, lesson_id=lesson_id, completed=True)
        db.add(lesson_prog)
    else:
        lesson_prog.completed = True

    # Mark skill progress
    skill_id = lesson.skill_id
    skill_prog = db.query(UserSkillProgress).filter(
        UserSkillProgress.user_id == current_user.id,
        UserSkillProgress.skill_id == skill_id
    ).first()

    if not skill_prog:
        skill_prog = UserSkillProgress(user_id=current_user.id, skill_id=skill_id, progress_level=1, completed=True)
        db.add(skill_prog)
    else:
        skill_prog.progress_level += 1
        skill_prog.completed = True

    db.commit()
    db.refresh(current_user)

    return {
        "success": True,
        "user": {
            "id": current_user.id,
            "total_xp": current_user.total_xp,
            "hearts": current_user.hearts,
            "gems": current_user.gems,
            "streak": current_user.streak
        }
    }
