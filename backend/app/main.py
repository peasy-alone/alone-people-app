from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.users import router as users_router

app = FastAPI(
    title="Alone People API",
    description="Backend for Alone People 18+",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users_router)

@app.get("/")
async def root():
    return {
        "message": "Welcome to Alone People API",
        "status": "working"
    }

@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "service": "alone-people-backend"
    }