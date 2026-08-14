from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.models.course import Course, Unit, Skill, Lesson, Exercise
from app.models.user import UserSkillProgress

def get_learning_path(db: Session, user_id: int, language: str = "es"):
    # Fetch course by language code (es, en, hi, te)
    course = db.query(Course).filter(Course.language_pair.startswith(language.lower())).first()
    if not course:
        course = db.query(Course).first()
    if not course:
        return None
    
    units = db.query(Unit).filter(Unit.course_id == course.id).order_by(Unit.order).all()
    
    path_data = {
        "course_id": course.id,
        "title": course.title,
        "units": []
    }
    
    previous_completed = True # First skill in course is unlocked by default
    
    for unit in units:
        unit_data = {
            "id": unit.id,
            "title": unit.title,
            "description": unit.description,
            "order": unit.order,
            "skills": []
        }
        
        skills = db.query(Skill).filter(Skill.unit_id == unit.id).order_by(Skill.order).all()
        
        for skill in skills:
            progress = db.query(UserSkillProgress).filter_by(user_id=user_id, skill_id=skill.id).first()
            
            # Find first lesson for this skill
            first_lesson = db.query(Lesson).filter(Lesson.skill_id == skill.id).order_by(Lesson.order).first()
            lesson_id = first_lesson.id if first_lesson else None

            if progress and progress.completed:
                status = "COMPLETED"
                skill_completed = True
            elif progress and progress.progress_level > 0:
                status = "IN_PROGRESS"
                skill_completed = False
            elif previous_completed:
                status = "AVAILABLE"
                skill_completed = False
            else:
                status = "LOCKED"
                skill_completed = False

            unit_data["skills"].append({
                "id": skill.id,
                "title": skill.title,
                "icon": skill.icon,
                "order": skill.order,
                "status": status,
                "progress_level": progress.progress_level if progress else 0,
                "lesson_id": lesson_id
            })
            
            previous_completed = skill_completed
            
        path_data["units"].append(unit_data)
        
    return path_data

def get_lesson(db: Session, lesson_id: int):
    return db.query(Lesson).filter(Lesson.id == lesson_id).first()
