from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import timedelta
from typing import Annotated
import os
from slowapi import Limiter
from slowapi.util import get_remote_address
from src.database.session import get_session
from src.models.user import User, UserCreate, UserRead
from src.utils.jwt import verify_password, create_access_token, get_password_hash
from src.core.exceptions import UnauthorizedException, ConflictException, ValidationException
from src.core.constants import SUCCESS_STATUS
from src.utils.responses import success_response
from src.utils.password import validate_password_strength

# Initialize rate limiter
limiter = Limiter(key_func=get_remote_address)

router = APIRouter(prefix="/auth", tags=["auth"])

from fastapi import Request

@router.post("/register", response_model=UserRead)
@limiter.limit("5/minute")  # Limit registration attempts
def register_user(request: Request, user_data: UserCreate, session: Session = Depends(get_session)):
    """
    Register a new user
    """
    # Validate password strength
    is_valid, error_msg = validate_password_strength(user_data.password)
    if not is_valid:
        raise ValidationException(message=error_msg)

    # Check if user with this email already exists
    existing_user = session.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise ConflictException(message="A user with this email already exists")

    # Hash the password
    password_hash = get_password_hash(user_data.password)

    # Create the new user
    db_user = User(
        email=user_data.email,
        password_hash=password_hash
    )

    # Add to session and commit
    session.add(db_user)
    session.commit()
    session.refresh(db_user)

    # Return success response
    return db_user

class LoginRequest:
    def __init__(self, email: str, password: str):
        self.email = email
        self.password = password

@router.post("/login")
@limiter.limit("10/minute")  # Limit login attempts
async def login_user(request, session: Session = Depends(get_session)):
    """
    Authenticate user and return JWT token
    """
    # Parse JSON data from request
    json_data = await request.json()
    email = json_data.get("email")
    password = json_data.get("password")

    if not email or not password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email and password are required"
        )

    # Find user by email
    user = session.query(User).filter(User.email == email).first()

    # Check if user exists and password is correct
    if not user or not verify_password(password, user.password_hash):
        raise UnauthorizedException(message="Incorrect email or password")

    # Check if user is active
    if not user.is_active:
        raise UnauthorizedException(message="Inactive account")

    # Create access token
    access_token_expires = timedelta(minutes=int(os.getenv("JWT_ACCESS_TOKEN_EXPIRE_MINUTES", "30")))
    token_data = {
        "sub": str(user.id),  # Convert UUID to string
        "email": user.email,
        "role": "user"  # Default role
    }
    access_token = create_access_token(
        data=token_data, expires_delta=access_token_expires
    )

    # Return success response with token
    return success_response(
        message="Login successful",
        data={"token": access_token}
    )