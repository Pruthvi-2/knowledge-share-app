from fastapi import APIRouter, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from models import Session, SessionCreate
from datetime import datetime
from typing import List
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

router = APIRouter()

# MongoDB connection
MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "knowledge_sharing")
COLLECTION_NAME = os.getenv("COLLECTION_NAME", "sessions")
client = AsyncIOMotorClient(MONGO_URL)
db = client[DATABASE_NAME]
collection = db[COLLECTION_NAME]

@router.get("/sessions", response_model=List[Session])
async def get_sessions():
    sessions = []
    async for session in collection.find():
        session["id"] = str(session["_id"])
        del session["_id"]
        sessions.append(Session(**session))
    return sessions

@router.post("/sessions", response_model=Session)
async def create_session(session: SessionCreate):
    session_dict = session.dict()
    session_dict["createdAt"] = datetime.utcnow()
    result = await collection.insert_one(session_dict)
    session_dict["id"] = str(result.inserted_id)
    return Session(**session_dict)