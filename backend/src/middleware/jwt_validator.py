from fastapi import Request, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import Optional
import os
from jose import JWTError, jwt
from src.core.constants import ERROR_STATUS

# JWT configuration
SECRET_KEY = os.getenv("JWT_SECRET", "your-default-secret-key-change-in-production")
ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")

security = HTTPBearer()

async def jwt_validation_middleware(request: Request, call_next):
    """
    Middleware to validate JWT tokens for protected routes
    """
    # Define public routes that don't require authentication
    public_routes = ["/api/auth/login", "/api/auth/register", "/docs", "/redoc", "/openapi.json"]
    
    # Skip validation for public routes
    if request.url.path in public_routes:
        response = await call_next(request)
        return response
    
    # Extract token from authorization header
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "status": ERROR_STATUS,
                "message": "Missing or invalid authorization header"
            },
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    token = auth_header.split(" ")[1]
    
    try:
        # Decode the token
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        
        # Add user info to request state for use in route handlers
        request.state.user_id = payload.get("sub")
        request.state.user_email = payload.get("email")
        request.state.user_role = payload.get("role", "user")
        
        # Check if token is expired
        import datetime
        current_time = datetime.datetime.utcnow()
        exp_time = datetime.datetime.fromtimestamp(payload.get("exp", 0))
        
        if current_time > exp_time:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail={
                    "status": ERROR_STATUS,
                    "message": "Token has expired"
                },
                headers={"WWW-Authenticate": "Bearer"},
            )
        
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "status": ERROR_STATUS,
                "message": "Could not validate credentials"
            },
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    response = await call_next(request)
    return response