import pytest
from app.models.user import User, UserSkillProgress
from app.services.course_service import get_learning_path
from sqlalchemy.orm import Session
from app.db.database import engine, Base, SessionLocal

@pytest.fixture(scope="module")
def db_session():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    yield db
    db.close()
    Base.metadata.drop_all(bind=engine)

def test_streak_logic(db_session: Session):
    user = User(username="testuser", streak=0, total_xp=0, hearts=5, gems=0)
    db_session.add(user)
    db_session.commit()
    assert user.streak == 0
    assert user.hearts == 5

def test_heart_decrease(db_session: Session):
    user = db_session.query(User).filter_by(username="testuser").first()
    user.hearts -= 1
    db_session.commit()
    assert user.hearts == 4

def test_xp_increase(db_session: Session):
    user = db_session.query(User).filter_by(username="testuser").first()
    user.total_xp += 15
    db_session.commit()
    assert user.total_xp == 15
