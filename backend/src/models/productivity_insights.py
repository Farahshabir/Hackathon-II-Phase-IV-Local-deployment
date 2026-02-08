from sqlmodel import SQLModel, Field
from datetime import datetime, date
from typing import Optional, List
import uuid

class ProductivityInsightsBase(SQLModel):
    user_id: int = Field(foreign_key="user.id")
    period_start: date
    period_end: date
    completion_rate: float = Field(ge=0.0, le=1.0)
    avg_priority: Optional[str] = Field(default=None, max_length=20)
    top_categories: Optional[List[str]] = Field(default=None)
    recommendations: Optional[List[str]] = Field(default=None)

class ProductivityInsights(ProductivityInsightsBase, table=True):
    id: int = Field(default=None, primary_key=True)
    generated_at: datetime = Field(default_factory=datetime.utcnow)
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ProductivityInsightsRead(ProductivityInsightsBase):
    id: int
    generated_at: datetime
    created_at: datetime

class ProductivityInsightsCreate(ProductivityInsightsBase):
    pass

class ProductivityInsightsUpdate(SQLModel):
    completion_rate: Optional[float] = Field(default=None, ge=0.0, le=1.0)
    avg_priority: Optional[str] = None
    top_categories: Optional[List[str]] = None
    recommendations: Optional[List[str]] = None