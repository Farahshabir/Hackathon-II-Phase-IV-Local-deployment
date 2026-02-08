import asyncio
from sqlmodel import SQLModel
from sqlalchemy import create_engine
from src.models.user import User
from src.models.task import Task
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://user:password@localhost:5432/todo_db")

def create_db_tables():
    """
    Create all database tables based on SQLModel models
    """
    engine = create_engine(DATABASE_URL)
    
    # Create all tables
    SQLModel.metadata.create_all(engine)
    print("Database tables created successfully!")

if __name__ == "__main__":
    create_db_tables()