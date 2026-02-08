from sqlalchemy.orm import Session
from src.models.user import User, UserCreate
from src.utils.jwt import get_password_hash
from src.utils.password import validate_password_strength
from src.core.exceptions import ValidationException, ConflictException

class UserService:
    @staticmethod
    def create_user(session: Session, user_data: UserCreate) -> User:
        """
        Create a new user with validation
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
        
        return db_user
    
    @staticmethod
    def get_user_by_email(session: Session, email: str) -> User:
        """
        Get a user by email
        """
        return session.query(User).filter(User.email == email).first()
    
    @staticmethod
    def get_user_by_id(session: Session, user_id: str) -> User:
        """
        Get a user by ID
        """
        return session.get(User, user_id)
    
    @staticmethod
    def update_user(session: Session, user_id: str, update_data: dict) -> User:
        """
        Update a user
        """
        db_user = session.get(User, user_id)
        if not db_user:
            return None
        
        # Update fields if provided
        for field, value in update_data.items():
            if hasattr(db_user, field) and value is not None:
                setattr(db_user, field, value)
        
        session.commit()
        session.refresh(db_user)
        return db_user
    
    @staticmethod
    def delete_user(session: Session, user_id: str) -> bool:
        """
        Delete a user
        """
        db_user = session.get(User, user_id)
        if not db_user:
            return False
        
        session.delete(db_user)
        session.commit()
        return True