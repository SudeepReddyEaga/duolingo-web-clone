import secrets
import hashlib
from passlib.context import CryptContext
from fastapi import Request, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime, timezone

from app.db.database import get_db
from app.models.user import User, Session as SessionModel

# Use argon2 for password hashing
pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_session_token():
    return secrets.token_urlsafe(32)

def get_token_hash(token: str):
    return hashlib.sha256(token.encode()).hexdigest()

def get_current_user(request: Request, db: Session = Depends(get_db)):
    token = request.cookies.get("session_token")
    
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
        )
    
    token_hash = get_token_hash(token)
    
    session = db.query(SessionModel).filter(
        SessionModel.token_hash == token_hash,
        SessionModel.expires_at > datetime.now(timezone.utc)
    ).first()
    
    if not session:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session expired or invalid",
        )
        
    user = db.query(User).filter(User.id == session.user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
        )
        
    return user

def get_current_user_optional(request: Request, db: Session = Depends(get_db)):
    token = request.cookies.get("session_token")
    if token:
        token_hash = get_token_hash(token)
        session = db.query(SessionModel).filter(
            SessionModel.token_hash == token_hash,
            SessionModel.expires_at > datetime.now(timezone.utc)
        ).first()
        if session:
            user = db.query(User).filter(User.id == session.user_id).first()
            if user:
                return user
                
    # Default fallback user (Learner ID 1) if no active session cookie
    default_user = db.query(User).filter(User.id == 1).first()
    return default_user

