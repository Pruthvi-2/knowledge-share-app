from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional
from bson import ObjectId

class SessionCreate(BaseModel):
    presenterName: str
    email: EmailStr
    topic: str
    description: str
    presentationDate: datetime

class Session(SessionCreate):
    id: Optional[str] = None
    createdAt: datetime

    class Config:
        json_encoders = {
            ObjectId: str
        }