from fastapi import APIRouter, Depends, Header, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User
from app.core.config import BOT_TOKEN
from app.core.telegram_auth import verify_telegram_init_data

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)

@router.post("/auth")
async def authenticate_user(
    x_telegram_init_data: str = Header(...),
    db: Session = Depends(get_db)
):
    try:
        telegram_user = verify_telegram_init_data(
            x_telegram_init_data,
            BOT_TOKEN
        )
    except (ValueError, KeyError, TypeError):
        raise HTTPException(
            status_code=401,
            detail="Invalid Telegram authentication data"
        )

    telegram_id = str(telegram_user["id"])

    user = db.query(User).filter(
        User.telegram_id == telegram_id
    ).first()

    if not user:
        user = User(
            telegram_id=telegram_id,
            username=telegram_user.get("username"),
            display_name=telegram_user.get("first_name")
        )
        db.add(user)
    else:
        user.username = telegram_user.get("username")
        user.display_name = telegram_user.get("first_name")

    db.commit()
    db.refresh(user)

    return {
        "status": "success",
        "user": {
            "id": user.id,
            "telegram_id": user.telegram_id,
            "username": user.username,
            "display_name": user.display_name
        }
    }

@router.get("/me")
async def get_current_user(db: Session = Depends(get_db)):
    user = db.query(User).first()

    if not user:
        return {
            "status": "success",
            "message": "Users table is connected",
            "user": None
        }

    return {
        "status": "success",
        "user": {
            "id": user.id,
            "telegram_id": user.telegram_id,
            "username": user.username,
            "display_name": user.display_name,
            "is_active": user.is_active
        }
    }