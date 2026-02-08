from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Optional
from datetime import date, timedelta
from src.database.session import get_session
from src.models.user import User
from src.api.deps import get_current_user
from src.services.insights_service import InsightsService
from src.models.productivity_insights import ProductivityInsightsRead
from src.utils.responses import success_response

router = APIRouter(prefix="/api/insights", tags=["insights"])

@router.get("/", response_model=ProductivityInsightsRead)
def get_productivity_insights(
    period: Optional[str] = "month",
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Get productivity insights for the authenticated user
    """
    # Determine the date range based on the period
    today = date.today()
    
    if period == "week":
        period_start = today - timedelta(days=7)
    elif period == "quarter":
        # Approximate: 3 months back
        period_start = today - timedelta(days=90)
    else:  # Default to month
        period_start = today - timedelta(days=30)
    
    period_end = today
    
    # Create insights service instance
    insights_service = InsightsService()
    
    # Try to find existing insights for this period
    from sqlmodel import select
    from src.models.productivity_insights import ProductivityInsights
    
    existing_insights_query = select(ProductivityInsights).where(
        ProductivityInsights.user_id == current_user.id,
        ProductivityInsights.period_start == period_start,
        ProductivityInsights.period_end == period_end
    )
    
    existing_insights = session.exec(existing_insights_query).first()
    
    if existing_insights:
        # Return existing insights
        return existing_insights
    else:
        # Create new insights record
        new_insights = insights_service.create_insights_record(
            session, current_user.id, period_start, period_end
        )
        return new_insights