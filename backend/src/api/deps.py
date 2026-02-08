from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from typing import Optional
from src.database.session import get_session
from src.models.user import User
from src.utils.jwt import verify_token
from src.core.constants import ERROR_STATUS

security = HTTPBearer()

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    session: Session = Depends(get_session)
) -> User:
    """
    Dependency to get the current authenticated user from the JWT token
    """
    token = credentials.credentials
    
    # Verify the token
    payload = verify_token(token)
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "status": ERROR_STATUS,
                "message": "Could not validate credentials"
            },
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Extract user ID from the token
    user_id: str = payload.get("sub")
    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "status": ERROR_STATUS,
                "message": "Could not validate credentials"
            },
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Query the user from the database
    user = session.get(User, user_id)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "status": ERROR_STATUS,
                "message": "User not found"
            },
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "status": ERROR_STATUS,
                "message": "Inactive user"
            },
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    return user