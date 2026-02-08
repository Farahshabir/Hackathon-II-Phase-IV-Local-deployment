from sqlmodel import SQLModel, Field
from datetime import datetime
from typing import Optional
import uuid

class AIAgentBase(SQLModel):
    name: str = Field(max_length=255)
    version: str = Field(max_length=50)
    config: Optional[dict] = Field(default=None)

class AIAgent(AIAgentBase, table=True):
    id: int = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class AIAgentRead(AIAgentBase):
    id: int
    created_at: datetime
    updated_at: datetime

class AIAgentCreate(AIAgentBase):
    pass

class AIAgentUpdate(SQLModel):
    name: Optional[str] = None
    version: Optional[str] = None
    config: Optional[dict] = None