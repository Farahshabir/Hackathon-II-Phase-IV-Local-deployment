from datetime import datetime, date, timedelta
from typing import List, Dict, Optional
from sqlmodel import Session, select
from ..models.productivity_insights import ProductivityInsights, ProductivityInsightsCreate
from ..models.task import Task, AIPriority
from sqlalchemy import func


class InsightsService:
    def __init__(self):
        pass

    def calculate_productivity_insights(self, db: Session, user_id: int, period_start: date, period_end: date) -> Dict:
        """
        Calculate productivity insights for a user over a specific period
        """
        # Get all tasks for the user in the specified period
        tasks_query = select(Task).where(
            Task.owner_id == user_id,
            Task.created_at >= datetime.combine(period_start, datetime.min.time()),
            Task.created_at <= datetime.combine(period_end, datetime.max.time())
        )
        tasks = db.exec(tasks_query).all()

        if not tasks:
            return {
                "completion_rate": 0.0,
                "avg_priority": None,
                "top_categories": [],
                "recommendations": ["No tasks found for this period. Start by creating some tasks to get insights."]
            }

        # Calculate completion rate
        completed_tasks = [task for task in tasks if task.completed]
        completion_rate = len(completed_tasks) / len(tasks) if tasks else 0.0

        # Calculate average priority
        priorities = [task.ai_priority for task in tasks if task.ai_priority]
        if priorities:
            # Count priority occurrences
            priority_counts = {}
            for priority in priorities:
                priority_counts[priority.value] = priority_counts.get(priority.value, 0) + 1
            
            # Find the most common priority
            avg_priority = max(priority_counts, key=priority_counts.get) if priority_counts else None
        else:
            avg_priority = None

        # Find top categories
        categories = [task.ai_category for task in tasks if task.ai_category]
        category_counts = {}
        for category in categories:
            category_counts[category] = category_counts.get(category, 0) + 1
        
        # Sort categories by count and get top 3
        top_categories = sorted(category_counts.items(), key=lambda x: x[1], reverse=True)[:3]
        top_categories = [cat[0] for cat in top_categories]

        # Generate recommendations based on data
        recommendations = self._generate_recommendations(tasks, completed_tasks, completion_rate, avg_priority, top_categories)

        return {
            "completion_rate": completion_rate,
            "avg_priority": avg_priority,
            "top_categories": top_categories,
            "recommendations": recommendations
        }

    def _generate_recommendations(self, all_tasks: List[Task], completed_tasks: List[Task], 
                                 completion_rate: float, avg_priority: Optional[str], 
                                 top_categories: List[str]) -> List[str]:
        """
        Generate personalized recommendations based on task data
        """
        recommendations = []

        # Completion rate recommendations
        if completion_rate < 0.5:
            recommendations.append("Your task completion rate is low. Try breaking larger tasks into smaller, more manageable pieces.")
        elif completion_rate > 0.8:
            recommendations.append("Great job completing tasks! Keep up the good work.")
        else:
            recommendations.append("Your completion rate is decent. Try to improve it by focusing on high-priority tasks.")

        # Priority recommendations
        if avg_priority == "high":
            recommendations.append("You're focusing on high-priority tasks. Make sure to also allocate time for medium and low priority tasks.")
        elif avg_priority == "low":
            recommendations.append("Consider focusing more on high-priority tasks to improve your productivity.")

        # Category recommendations
        if "Work" in top_categories and len(top_categories) > 0:
            recommendations.append("You're focusing heavily on work tasks. Remember to balance with personal tasks for well-being.")
        
        if "Personal" in top_categories and completion_rate < 0.5:
            recommendations.append("Personal tasks have a low completion rate. Try scheduling specific times for personal activities.")

        # Task timing recommendations
        if len(all_tasks) > 10:
            # Analyze task creation patterns
            recent_tasks = [task for task in all_tasks if 
                           datetime.now() - task.created_at <= timedelta(days=7)]
            if len(recent_tasks) / len(all_tasks) > 0.7:
                recommendations.append("You're creating many tasks at once. Try planning tasks over a longer period for better focus.")

        if not recommendations:
            recommendations.append("Keep up the good work! Your task management looks balanced.")

        return recommendations

    def create_insights_record(self, db: Session, user_id: int, period_start: date, 
                              period_end: date) -> ProductivityInsights:
        """
        Create a new productivity insights record based on calculated data
        """
        insights_data = self.calculate_productivity_insights(db, user_id, period_start, period_end)
        
        insights_create = ProductivityInsightsCreate(
            user_id=user_id,
            period_start=period_start,
            period_end=period_end,
            completion_rate=insights_data["completion_rate"],
            avg_priority=insights_data["avg_priority"],
            top_categories=insights_data["top_categories"],
            recommendations=insights_data["recommendations"]
        )
        
        insights = ProductivityInsights.model_validate(insights_create)
        db.add(insights)
        db.commit()
        db.refresh(insights)
        
        return insights