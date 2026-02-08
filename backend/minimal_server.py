from fastapi import FastAPI
from src.middleware.jwt_validator import jwt_validation_middleware
import os

# Initialize FastAPI app
app = FastAPI(
    title="Todo Backend API - Minimal",
    description="Minimal version for testing",
    version="1.0.0"
)

# Add JWT validation middleware
@app.middleware("http")
async def add_jwt_validation(request, call_next):
    # Skip validation for public routes
    if request.url.path in ["/", "/health", "/docs", "/redoc", "/openapi.json"]:
        response = await call_next(request)
        return response
    return await jwt_validation_middleware(request, call_next)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo Backend API - Minimal Version"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "todo-backend-api-minimal"}