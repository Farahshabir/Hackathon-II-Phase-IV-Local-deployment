from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import and_
from typing import List
from src.database.session import get_session
from src.models.task import TaskRead, TaskCreate, TaskUpdate
from src.models.user import User
from src.api.deps import get_current_user
from src.services.task_service import TaskService
from src.core.exceptions import ForbiddenException
from src.utils.responses import success_response, paginated_response

router = APIRouter(prefix="/api/tasks", tags=["tasks"])

@router.get("/", response_model=dict)
def get_tasks(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=100, description="Maximum number of records to return")
):
    """
    Get all tasks for the authenticated user
    """
    # Get tasks for the current user with pagination
    tasks, total_count = TaskService.get_user_tasks(
        session=session,
        user_id=current_user.id,
        skip=skip,
        limit=limit
    )
    
    # Convert to response format
    task_list = [TaskRead.from_orm(task) for task in tasks]
    
    return paginated_response(
        items=task_list,
        page=(skip // limit) + 1,
        page_size=limit,
        total_count=total_count
    )

@router.post("/", response_model=TaskRead)
def create_task(
    task_data: TaskCreate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Create a new task for the authenticated user
    """
    # Create the task using the service
    new_task = TaskService.create_task(
        session=session,
        user=current_user,
        task_data=task_data
    )
    
    return TaskRead.from_orm(new_task)

@router.get("/{task_id}", response_model=TaskRead)
def get_task(
    task_id: str,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Get a specific task by ID for the authenticated user
    """
    # Get the task ensuring it belongs to the current user
    task = TaskService.get_task_by_id_and_owner(
        session=session,
        task_id=task_id,
        owner_id=current_user.id
    )
    
    return TaskRead.from_orm(task)

@router.put("/{task_id}", response_model=TaskRead)
def update_task(
    task_id: str,
    task_data: TaskUpdate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Update a task for the authenticated user
    """
    # Update the task ensuring it belongs to the current user
    updated_task = TaskService.update_task(
        session=session,
        task_id=task_id,
        owner_id=current_user.id,
        update_data=task_data
    )
    
    return TaskRead.from_orm(updated_task)

@router.delete("/{task_id}")
def delete_task(
    task_id: str,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Delete a task for the authenticated user
    """
    # Delete the task ensuring it belongs to the current user
    TaskService.delete_task(
        session=session,
        task_id=task_id,
        owner_id=current_user.id
    )
    
    return success_response(message="Task deleted successfully")

@router.patch("/{task_id}/complete", response_model=TaskRead)
def toggle_task_completion(
    task_id: str,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Toggle the completion status of a task for the authenticated user
    """
    # Toggle the task completion status ensuring it belongs to the current user
    updated_task = TaskService.toggle_task_completion(
        session=session,
        task_id=task_id,
        owner_id=current_user.id
    )
    
    return TaskRead.from_orm(updated_task)