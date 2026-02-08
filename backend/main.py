from fastapi import FastAPI
from src.api.routes import tasks, auth, insights
from src.middleware.jwt_validator import jwt_validation_middleware
import os

# Initialize FastAPI app
app = FastAPI(
    title="Todo Backend API",
    description="Secure API for managing user tasks with JWT-based authentication and user-scoped data access",
    version="1.0.0"
)

# Add JWT validation middleware
@app.middleware("http")
async def add_jwt_validation(request, call_next):
    # Skip validation for public routes
    if request.url.path in ["/", "/health", "/docs", "/redoc", "/openapi.json", "/api/auth/login", "/api/auth/register"]:
        response = await call_next(request)
        return response
    return await jwt_validation_middleware(request, call_next)

# Include API routes
app.include_router(auth.router, prefix="/api")
app.include_router(tasks.router, prefix="/api")
app.include_router(insights.router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo Backend API with AI-Powered Insights"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "todo-backend-api"}