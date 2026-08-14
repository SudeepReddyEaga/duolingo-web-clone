from pydantic import BaseModel, EmailStr, constr
from typing import Optional
from datetime import date, datetime

class UserBase(BaseModel):
    username: str
    email: Optional[str] = None
    display_name: Optional[str] = None

class UserCreate(UserBase):
    password: str
    confirm_password: str
    
class UserLogin(BaseModel):
    email: str
    password: str

class User(UserBase):
    id: int
    avatar: Optional[str] = None
    streak: int
    total_xp: int
    hearts: int
    last_activity_date: Optional[date] = None
    gems: int
    created_at: Optional[datetime] = None

    class Config:
        orm_mode = True
        from_attributes = True

class UserStats(BaseModel):
    streak: int
    total_xp: int
    hearts: int
    gems: int
    lessons_completed: int
    skills_completed: int
    daily_goal_xp: int
    daily_xp: int

class LeaderboardUser(BaseModel):
    id: int
    username: str
    total_xp: int
    is_current_user: bool
