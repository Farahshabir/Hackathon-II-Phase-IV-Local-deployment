import asyncio
import os
from datetime import datetime
from typing import Dict, List, Optional, Tuple
from ..models.task import AIPriority
from ..utils.ai_utils import extract_date_from_text


class AIAgentService:
    def __init__(self):
        # Simplified initialization without external dependencies
        self.enabled = os.getenv("AI_AGENT_ENABLED", "true").lower() == "true"

    async def process_task(self, task_text: str) -> Dict:
        """
        Process a task text and return AI-generated enhancements
        """
        if not self.enabled:
            return {
                "ai_priority": None,
                "ai_category": None,
                "ai_due_date": None,
                "ai_confidence": None,
                "ai_processed_at": datetime.utcnow()
            }

        # Validate input
        if not task_text or not isinstance(task_text, str):
            print("Invalid task text provided to AI agent")
            return {
                "ai_priority": None,
                "ai_category": None,
                "ai_due_date": None,
                "ai_confidence": None,
                "ai_processed_at": datetime.utcnow()
            }

        # Limit task text length to prevent prompt injection and excessive costs
        if len(task_text) > 1000:
            task_text = task_text[:1000]

        try:
            # Simulate AI processing with basic heuristics
            priority = self._simulate_priority(task_text)
            category = self._simulate_category(task_text)
            due_date = self._simulate_due_date(task_text)
            
            # Calculate a simple confidence score
            confidence = self._calculate_confidence(str(priority), str(category), str(due_date))

            return {
                "ai_priority": priority,
                "ai_category": category,
                "ai_due_date": due_date,
                "ai_confidence": confidence,
                "ai_processed_at": datetime.utcnow()
            }
        except Exception as e:
            print(f"Error processing task with AI: {str(e)}")
            # Return empty results but still mark as processed
            return {
                "ai_priority": None,
                "ai_category": None,
                "ai_due_date": None,
                "ai_confidence": None,
                "ai_processed_at": datetime.utcnow()
            }

    def _simulate_priority(self, task_text: str) -> Optional[AIPriority]:
        """Simulate priority determination based on keywords"""
        task_lower = task_text.lower()
        
        # Keywords indicating high priority
        high_priority_keywords = ["urgent", "asap", "immediately", "critical", "emergency", "deadline"]
        # Keywords indicating low priority
        low_priority_keywords = ["later", "whenever", "eventually", "maybe"]
        
        if any(keyword in task_lower for keyword in high_priority_keywords):
            return AIPriority.high
        elif any(keyword in task_lower for keyword in low_priority_keywords):
            return AIPriority.low
        else:
            return AIPriority.medium

    def _simulate_category(self, task_text: str) -> Optional[str]:
        """Simulate category classification based on keywords"""
        task_lower = task_text.lower()
        
        category_keywords = {
            "Work": ["meeting", "project", "report", "email", "boss", "client", "work", "office"],
            "Personal": ["family", "friend", "personal", "my", "house", "home"],
            "Health": ["doctor", "appointment", "medicine", "exercise", "health", "medical"],
            "Finance": ["bill", "payment", "money", "bank", "financial", "tax", "expense"],
            "Education": ["study", "learn", "course", "school", "exam", "homework", "research"],
            "Errands": ["shopping", "grocery", "errand", "buy", "store", "post office"],
            "Recreation": ["fun", "game", "movie", "vacation", "trip", "leisure", "hobby"]
        }
        
        for category, keywords in category_keywords.items():
            if any(keyword in task_lower for keyword in keywords):
                return category
        
        return "Other"

    def _simulate_due_date(self, task_text: str) -> Optional[datetime]:
        """Simulate due date extraction"""
        # Try to extract date from the task text
        return extract_date_from_text(task_text)

    def _calculate_confidence(self, priority_resp: str, category_resp: str, due_date_resp: str) -> Optional[float]:
        """Calculate a simple confidence score based on response definiteness"""
        # Count how many responses seem definitive
        responses = [priority_resp, category_resp, due_date_resp]

        definitive_count = 0
        for resp in responses:
            if resp and str(resp).lower() not in ["none", "null", "", "not specified", "unknown", "na"]:
                definitive_count += 1

        if definitive_count == 0:
            return 0.0
        elif definitive_count == len(responses):
            return 1.0
        else:
            return definitive_count / len(responses)