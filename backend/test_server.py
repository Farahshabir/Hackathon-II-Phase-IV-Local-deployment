from fastapi import FastAPI
import os

# Initialize FastAPI app
app = FastAPI(
    title="Todo Backend API - Test",
    description="Test version without JWT middleware",
    version="1.0.0"
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo Backend API - Test Version"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "todo-backend-api-test"}

# Import and include routes without middleware
from src.api.routes import tasks
app.include_router(tasks.router)