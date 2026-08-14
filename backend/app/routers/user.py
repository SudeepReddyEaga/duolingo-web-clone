from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.db.database import get_db
from app.models.user import User
from app.core.security import get_current_user_optional

router = APIRouter(prefix="/api", tags=["user"])

@router.get("/user/stats")
def get_user_stats(current_user: User = Depends(get_current_user_optional)):
    if not current_user:
        raise HTTPException(status_code=404, detail="User not found")
    
    joined = current_user.created_at.strftime("Joined %B %Y") if current_user.created_at else "Joined December 2023"
    
    return {
        "id": current_user.id,
        "username": current_user.username,
        "email": current_user.email,
        "display_name": current_user.display_name or current_user.username,
        "name": current_user.display_name or current_user.username,
        "avatar": current_user.avatar,
        "created_at": current_user.created_at,
        "joined_date": joined,
        "streak": current_user.streak or 0,
        "total_xp": current_user.total_xp or 0,
        "hearts": current_user.hearts if current_user.hearts is not None else 5,
        "gems": current_user.gems if current_user.gems is not None else 500
    }

@router.post("/user/refill-hearts")
def refill_hearts(db: Session = Depends(get_db), current_user: User = Depends(get_current_user_optional)):
    if not current_user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    if current_user.hearts >= 5:
        return {"success": False, "message": "Hearts are already full!", "hearts": current_user.hearts, "gems": current_user.gems}
    
    refill_cost = 50
    if current_user.gems < refill_cost:
        raise HTTPException(status_code=400, detail=f"Not enough gems! Need {refill_cost} gems.")
    
    current_user.gems -= refill_cost
    current_user.hearts = 5
    db.commit()
    db.refresh(current_user)

    return {
        "success": True,
        "message": "Hearts refilled successfully!",
        "hearts": current_user.hearts,
        "gems": current_user.gems
    }

@router.get("/leaderboard")
def get_leaderboard(db: Session = Depends(get_db)):
    users = db.query(User).order_by(desc(User.total_xp)).limit(10).all()
    
    leaderboard_data = []
    for idx, u in enumerate(users, start=1):
        leaderboard_data.append({
            "rank": idx,
            "id": u.id,
            "username": u.username,
            "display_name": u.display_name or u.username,
            "avatar": u.avatar or "👤",
            "total_xp": u.total_xp or 0,
            "streak": u.streak or 0
        })
        
    return leaderboard_data
