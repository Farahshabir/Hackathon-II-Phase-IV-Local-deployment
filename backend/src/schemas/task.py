from pydantic import BaseModel, validator
from typing import Optional
from datetime import datetime
import html

class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    completed: bool = False

    @validator('title')
    def title_must_not_be_empty(cls, v):
        if not v or v.strip() == "":
            raise ValueError('Title must not be empty')
        if len(v) > 255:
            raise ValueError('Title must not exceed 255 characters')
        # Sanitize input to prevent XSS
        sanitized = html.escape(v)
        return sanitized.strip()

    @validator('description')
    def description_length_check(cls, v):
        if v and len(v) > 1000:
            raise ValueError('Description must not exceed 1000 characters')
        # Sanitize input to prevent XSS
        if v:
            return html.escape(v)
        return v

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None

    @validator('title')
    def title_length_check(cls, v):
        if v and (len(v) < 1 or len(v) > 255):
            raise ValueError('Title must be between 1 and 255 characters')
        if v:
            # Sanitize input to prevent XSS
            sanitized = html.escape(v)
            return sanitized.strip()
        return v

    @validator('description')
    def description_length_check_optional(cls, v):
        if v and len(v) > 1000:
            raise ValueError('Description must not exceed 1000 characters')
        # Sanitize input to prevent XSS
        if v:
            return html.escape(v)
        return v