from fastapi import FastAPI

# Initialize FastAPI app
app = FastAPI(
    title="Todo Backend API - No Middleware",
    description="Version without any middleware for testing",
    version="1.0.0"
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo Backend API - No Middleware"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "todo-backend-api-no-middleware"}