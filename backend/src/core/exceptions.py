from fastapi import HTTPException, status
from typing import Dict, Any
from src.core.constants import ERROR_STATUS, SUCCESS_STATUS

class APIException(HTTPException):
    """
    Base exception class for API-specific exceptions
    """
    def __init__(self, status_code: int, message: str, details: Dict[str, Any] = None):
        super().__init__(
            status_code=status_code,
            detail={
                "status": ERROR_STATUS,
                "message": message,
                "details": details or {}
            }
        )

class UnauthorizedException(APIException):
    """
    Exception for unauthorized access attempts
    """
    def __init__(self, message: str = "Not authenticated"):
        super().__init__(
            status_code=status.HTTP_401_UNAUTHORIZED,
            message=message
        )

class ForbiddenException(APIException):
    """
    Exception for forbidden access attempts
    """
    def __init__(self, message: str = "Access denied"):
        super().__init__(
            status_code=status.HTTP_403_FORBIDDEN,
            message=message
        )

class NotFoundException(APIException):
    """
    Exception for resource not found
    """
    def __init__(self, resource: str = "Resource"):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            message=f"{resource} not found"
        )

class ConflictException(APIException):
    """
    Exception for resource conflicts
    """
    def __init__(self, message: str = "Resource already exists"):
        super().__init__(
            status_code=status.HTTP_409_CONFLICT,
            message=message
        )

class ValidationException(APIException):
    """
    Exception for validation errors
    """
    def __init__(self, message: str = "Validation error", details: Dict[str, Any] = None):
        super().__init__(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            message=message,
            details=details
        )

def create_success_response(data: Any = None, message: str = "Operation successful") -> Dict[str, Any]:
    """
    Create a standardized success response
    """
    response = {
        "status": SUCCESS_STATUS,
        "message": message
    }
    if data is not None:
        response["data"] = data
    return response