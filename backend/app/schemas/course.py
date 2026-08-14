from pydantic import BaseModel
from typing import List, Optional, Any
from datetime import date

class ExerciseBase(BaseModel):
    type: str
    question: str
    correct_answer: str
    options: Optional[Any] = None
    metadata_: Optional[Any] = None
    order_index: int
    xp_value: int

class Exercise(ExerciseBase):
    id: int
    lesson_id: int

    class Config:
        orm_mode = True
        from_attributes = True

class LessonBase(BaseModel):
    title: str
    xp_reward: int
    order: int

class Lesson(LessonBase):
    id: int
    skill_id: int
    exercises: List[Exercise] = []

    class Config:
        orm_mode = True
        from_attributes = True

class SkillBase(BaseModel):
    title: str
    icon: str
    order: int

class Skill(SkillBase):
    id: int
    unit_id: int
    lessons: List[Lesson] = []

    class Config:
        orm_mode = True
        from_attributes = True

class UnitBase(BaseModel):
    title: str
    description: str
    order: int

class Unit(UnitBase):
    id: int
    course_id: int
    skills: List[Skill] = []

    class Config:
        orm_mode = True
        from_attributes = True

class CourseBase(BaseModel):
    title: str
    description: str
    language_pair: str

class Course(CourseBase):
    id: int
    units: List[Unit] = []

    class Config:
        orm_mode = True
        from_attributes = True
