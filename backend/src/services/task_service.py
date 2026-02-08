from sqlalchemy.orm import Session
from sqlalchemy import and_
from typing import Tuple, List
from datetime import datetime
from src.models.task import Task, TaskCreate, TaskUpdate
from src.models.user import User
from src.core.exceptions import NotFoundException, ForbiddenException
from .ai_agent_service import AIAgentService


class TaskService:
    def __init__(self):
        self.ai_agent_service = AIAgentService()

    @staticmethod
    def create_task(session: Session, user: User, task_data: TaskCreate) -> Task:
        """
        Create a new task for the user
        """
        db_task = Task(
            title=task_data.title,
            description=task_data.description,
            completed=task_data.completed,
            owner_id=user.id
        )

        session.add(db_task)
        session.flush()  # Flush to get the ID without committing

        # Process the task with AI agent to add enhancements
        ai_agent_service = AIAgentService()
        ai_results = ai_agent_service.process_task(task_data.title + " " + (task_data.description or ""))
        
        # Apply AI enhancements to the task
        for field, value in ai_results.items():
            if hasattr(db_task, field):
                setattr(db_task, field, value)

        session.commit()
        session.refresh(db_task)

        return db_task

    @staticmethod
    def get_user_tasks(
        session: Session,
        user_id: str,
        skip: int = 0,
        limit: int = 20
    ) -> Tuple[List[Task], int]:
        """
        Get all tasks for a specific user with pagination
        """
        # Get tasks for the user
        query = session.query(Task).filter(Task.owner_id == user_id)

        # Get total count
        total_count = query.count()

        # Apply pagination
        tasks = query.offset(skip).limit(limit).all()

        return tasks, total_count

    @staticmethod
    def get_task_by_id_and_owner(session: Session, task_id: str, owner_id: str) -> Task:
        """
        Get a specific task by ID and owner ID to ensure ownership
        """
        task = session.query(Task).filter(
            and_(Task.id == task_id, Task.owner_id == owner_id)
        ).first()

        if not task:
            raise NotFoundException(resource="Task")

        return task

    @staticmethod
    def update_task(session: Session, task_id: str, owner_id: str, update_data: TaskUpdate) -> Task:
        """
        Update a task if it belongs to the owner
        """
        task = TaskService.get_task_by_id_and_owner(session, task_id, owner_id)

        # Update fields if provided
        for field, value in update_data.dict(exclude_unset=True).items():
            if hasattr(task, field):
                setattr(task, field, value)

        # Process the updated task with AI agent to refresh enhancements
        ai_agent_service = AIAgentService()
        combined_text = task.title + " " + (task.description or "")
        ai_results = ai_agent_service.process_task(combined_text)
        
        # Apply AI enhancements to the task
        for field, value in ai_results.items():
            if hasattr(task, field):
                setattr(task, field, value)

        task.updated_at = datetime.utcnow()
        session.commit()
        session.refresh(task)

        return task

    @staticmethod
    def delete_task(session: Session, task_id: str, owner_id: str) -> bool:
        """
        Delete a task if it belongs to the owner
        """
        task = TaskService.get_task_by_id_and_owner(session, task_id, owner_id)

        session.delete(task)
        session.commit()

        return True

    @staticmethod
    def toggle_task_completion(session: Session, task_id: str, owner_id: str) -> Task:
        """
        Toggle the completion status of a task
        """
        task = TaskService.get_task_by_id_and_owner(session, task_id, owner_id)

        task.completed = not task.completed
        task.updated_at = datetime.utcnow()

        session.commit()
        session.refresh(task)

        return task