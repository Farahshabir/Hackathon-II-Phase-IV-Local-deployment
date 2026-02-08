import re
from datetime import datetime, timedelta
from typing import Optional
import dateutil.parser


def extract_date_from_text(text: str) -> Optional[datetime]:
    """
    Extract date from natural language text using various patterns
    """
    if not text or text.lower() in ["none", "null", "", "no date", "not specified"]:
        return None

    # Convert to lowercase for easier pattern matching
    text_lower = text.lower().strip()

    # Handle relative dates
    if "today" in text_lower:
        return datetime.combine(datetime.today().date(), datetime.min.time())
    elif "tomorrow" in text_lower:
        return datetime.combine((datetime.today() + timedelta(days=1)).date(), datetime.min.time())
    elif "yesterday" in text_lower:
        return datetime.combine((datetime.today() - timedelta(days=1)).date(), datetime.min.time())

    # Handle day of week
    days_of_week = {
        "monday": 0, "tuesday": 1, "wednesday": 2, "thursday": 3,
        "friday": 4, "saturday": 5, "sunday": 6
    }

    for day_name, day_num in days_of_week.items():
        if day_name in text_lower:
            today = datetime.today()
            days_ahead = day_num - today.weekday()
            if days_ahead <= 0:  # Target day already happened this week
                days_ahead += 7
            return datetime.combine((today + timedelta(days_ahead)).date(), datetime.min.time())

    # Handle common date formats
    try:
        # Try to parse using dateutil which handles many formats
        parsed_date = dateutil.parser.parse(text, fuzzy=True)
        return parsed_date
    except (ValueError, TypeError):
        # If dateutil fails, try common patterns
        pass

    # Try common patterns like YYYY-MM-DD
    date_patterns = [
        r'\b(\d{4})-(\d{1,2})-(\d{1,2})\b',  # YYYY-MM-DD
        r'\b(\d{1,2})/(\d{1,2})/(\d{4})\b',  # MM/DD/YYYY
        r'\b(\d{1,2})-(\d{1,2})-(\d{4})\b',  # MM-DD-YYYY
    ]

    for pattern in date_patterns:
        match = re.search(pattern, text)
        if match:
            try:
                if pattern == r'\b(\d{4})-(\d{1,2})-(\d{1,2})\b':
                    year, month, day = map(int, match.groups())
                else:
                    month, day, year = map(int, match.groups())
                
                return datetime(year, month, day)
            except ValueError:
                continue

    # If no pattern matches, return None
    return None


def normalize_priority(priority_str: str) -> Optional[str]:
    """
    Normalize priority strings to standard values
    """
    if not priority_str:
        return None

    priority_lower = priority_str.lower().strip()

    if any(word in priority_lower for word in ["high", "urgent", "important", "critical", "asap", "immediate"]):
        return "high"
    elif any(word in priority_lower for word in ["medium", "normal", "standard", "regular", "moderate"]):
        return "medium"
    elif any(word in priority_lower for word in ["low", "minor", "optional", "later"]):
        return "low"

    return priority_str.title()


def normalize_category(category_str: str) -> Optional[str]:
    """
    Normalize category strings to standard values
    """
    if not category_str:
        return None

    category_lower = category_str.lower().strip()

    # Common category mappings
    category_mappings = {
        "work": "Work",
        "job": "Work",
        "office": "Work",
        "business": "Work",
        "personal": "Personal",
        "private": "Personal",
        "home": "Personal",
        "family": "Personal",
        "health": "Health",
        "medical": "Health",
        "doctor": "Health",
        "fitness": "Health",
        "finance": "Finance",
        "money": "Finance",
        "banking": "Finance",
        "budget": "Finance",
        "education": "Education",
        "study": "Education",
        "school": "Education",
        "learning": "Education",
        "course": "Education",
        "errands": "Errands",
        "shopping": "Errands",
        "grocery": "Errands",
        "chores": "Errands",
        "recreation": "Recreation",
        "fun": "Recreation",
        "entertainment": "Recreation",
        "hobby": "Recreation",
        "vacation": "Recreation",
        "travel": "Travel"
    }

    return category_mappings.get(category_lower, category_str.title())