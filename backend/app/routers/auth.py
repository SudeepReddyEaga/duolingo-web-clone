from fastapi import APIRouter, Depends, HTTPException, Response, Request, status
from sqlalchemy.orm import Session
from datetime import datetime, timedelta, timezone

from app.db.database import get_db
from app.models.user import User, Session as SessionModel, UserPreferences, UserSkillProgress, UserLessonProgress, DailyActivity
from app.schemas.user import UserCreate, UserLogin, User as UserSchema
from app.core.security import get_password_hash, verify_password, create_session_token, get_token_hash, get_current_user, get_current_user_optional
from sqlalchemy import or_

router = APIRouter(prefix="/api/auth", tags=["auth"])

SESSION_MAX_AGE = 7 * 24 * 60 * 60 # 7 days in seconds

@router.post("/register", response_model=UserSchema)
def register(user: UserCreate, response: Response, db: Session = Depends(get_db)):
    if user.password != user.confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match")
        
    if db.query(User).filter(User.username == user.username).first():
        raise HTTPException(status_code=400, detail="Username already registered")
        
    if user.email and db.query(User).filter(User.email == user.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")
    
    new_user = User(
        username=user.username,
        email=user.email or f"{user.username}@example.com",
        display_name=user.display_name or user.username,
        hashed_password=get_password_hash(user.password),
        streak=0,
        total_xp=0,
        hearts=5,
        gems=500
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    # Create default preferences
    prefs = UserPreferences(user_id=new_user.id)
    db.add(prefs)
    
    # Create session
    token = create_session_token()
    token_hash = get_token_hash(token)
    expires_at = datetime.now(timezone.utc) + timedelta(seconds=SESSION_MAX_AGE)
    
    session = SessionModel(
        user_id=new_user.id,
        token_hash=token_hash,
        expires_at=expires_at
    )
    db.add(session)
    db.commit()
    
    response.set_cookie(
        key="session_token",
        value=token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=SESSION_MAX_AGE,
        path="/"
    )
    
    return new_user

@router.post("/login", response_model=UserSchema)
def login(user_data: UserLogin, response: Response, db: Session = Depends(get_db)):
    # Support login by email OR username
    user = db.query(User).filter(
        or_(User.email == user_data.email, User.username == user_data.email)
    ).first()
    
    if not user:
        raise HTTPException(status_code=404, detail="User doesn't exist. Please create a new account.")
    
    if not verify_password(user_data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect password. Please try again.")
    
    # Create session
    token = create_session_token()
    token_hash = get_token_hash(token)
    expires_at = datetime.now(timezone.utc) + timedelta(seconds=SESSION_MAX_AGE)
    
    session = SessionModel(
        user_id=user.id,
        token_hash=token_hash,
        expires_at=expires_at
    )
    db.add(session)
    db.commit()
    
    response.set_cookie(
        key="session_token",
        value=token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=SESSION_MAX_AGE,
        path="/"
    )
    
    return user

@router.get("/me")
def get_me(current_user: User = Depends(get_current_user_optional)):
    if not current_user:
        return {"authenticated": False, "user": None}
    return {
        "authenticated": True,
        "user": UserSchema.model_validate(current_user)
    }

@router.post("/logout")
def logout(request: Request, response: Response, db: Session = Depends(get_db)):
    token = request.cookies.get("session_token")
    if token:
        token_hash = get_token_hash(token)
        session = db.query(SessionModel).filter(SessionModel.token_hash == token_hash).first()
        if session:
            db.delete(session)
            db.commit()
            
    response.delete_cookie(key="session_token", path="/", samesite="lax")
    return {"detail": "Successfully logged out"}

