from typing import Any, Dict, Optional
from src.core.constants import SUCCESS_STATUS, ERROR_STATUS

def format_response(
    status: str,
    message: str,
    data: Optional[Any] = None,
    details: Optional[Dict[str, Any]] = None
) -> Dict[str, Any]:
    """
    Format a standardized API response
    """
    response = {
        "status": status,
        "message": message
    }
    
    if data is not None:
        response["data"] = data
        
    if details is not None:
        response["details"] = details
        
    return response

def success_response(
    message: str = "Success",
    data: Optional[Any] = None,
    details: Optional[Dict[str, Any]] = None
) -> Dict[str, Any]:
    """
    Create a success response
    """
    return format_response(
        status=SUCCESS_STATUS,
        message=message,
        data=data,
        details=details
    )

def error_response(
    message: str = "An error occurred",
    details: Optional[Dict[str, Any]] = None
) -> Dict[str, Any]:
    """
    Create an error response
    """
    return format_response(
        status=ERROR_STATUS,
        message=message,
        details=details
    )

def paginated_response(
    items: list,
    page: int,
    page_size: int,
    total_count: int
) -> Dict[str, Any]:
    """
    Create a paginated response
    """
    total_pages = (total_count + page_size - 1) // page_size
    
    return success_response(
        message="Paginated results",
        data={
            "items": items,
            "pagination": {
                "page": page,
                "page_size": page_size,
                "total_count": total_count,
                "total_pages": total_pages,
                "has_next": page < total_pages,
                "has_prev": page > 1
            }
        }
    )