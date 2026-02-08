from sqlmodel import SQLModel, Field
from datetime import datetime
from typing import Optional
import uuid
from enum import Enum

class AIPriority(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"

class TaskBase(SQLModel):
    title: str = Field(max_length=255)
    description: Optional[str] = Field(default=None, max_length=1000)
    completed: bool = Field(default=False)

class Task(TaskBase, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    owner_id: uuid.UUID = Field(foreign_key="user.id", nullable=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    # AI-generated fields
    ai_priority: Optional[AIPriority] = Field(default=None)
    ai_category: Optional[str] = Field(default=None, max_length=100)
    ai_due_date: Optional[datetime] = Field(default=None)
    ai_confidence: Optional[float] = Field(default=None, ge=0.0, le=1.0)
    ai_processed_at: Optional[datetime] = Field(default=None)

class TaskRead(TaskBase):
    id: uuid.UUID
    owner_id: uuid.UUID
    created_at: datetime
    updated_at: datetime
    
    # AI-generated fields
    ai_priority: Optional[AIPriority] = None
    ai_category: Optional[str] = None
    ai_due_date: Optional[datetime] = None
    ai_confidence: Optional[float] = None
    ai_processed_at: Optional[datetime] = None

class TaskCreate(TaskBase):
    pass

class TaskUpdate(SQLModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None