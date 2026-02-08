# Quickstart Guide: AI Agent Integration for Task App

## Overview
This guide explains how to set up and start working with the AI agent integration in the Task application. The AI agent enhances tasks by automatically assigning priority, due dates, and categories based on natural language processing.

## Prerequisites
- Python 3.11+ for backend development
- Node.js 18+ for frontend development
- Access to an AI service (OpenAI API key or local Hugging Face model)
- PostgreSQL database (Neon Serverless recommended)
- Better Auth configured for authentication

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment Variables
Create a `.env` file in the backend directory with the following:
```env
DATABASE_URL=postgresql://user:password@host:port/database
JWT_SECRET=your-jwt-secret
AI_PROVIDER=openai  # or 'huggingface' for local models
OPENAI_API_KEY=your-openai-api-key  # if using OpenAI
HF_MODEL_NAME=mistralai/Mistral-7B-Instruct-v0.2  # if using Hugging Face
AI_AGENT_ENABLED=true
```

### 3. Run Database Migrations
```bash
python alembic upgrade head
```

### 4. Start the Backend Server
```bash
python -m uvicorn main:app --reload
```

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the frontend directory:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_AI_FEATURE_ENABLED=true
```

### 3. Start the Frontend Development Server
```bash
npm run dev
```

## Using the AI Agent Features

### Creating Tasks with AI Enhancement
When creating a new task, the AI agent will automatically process the text to assign:
- Priority (low, medium, high)
- Category (work, personal, errands, etc.)
- Due date (extracted from natural language)

Example:
```javascript
// POST /api/tasks
{
  "title": "Submit quarterly report by Friday",
  "description": "Complete and submit the Q3 report to management"
}
```

The AI agent will process this and return:
```javascript
{
  "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "title": "Submit quarterly report by Friday",
  "description": "Complete and submit the Q3 report to management",
  "completed": false,
  "owner_id": "e47ac10b-58cc-4372-a567-0e02b2c3d478",
  "ai_priority": "high",
  "ai_category": "Work",
  "ai_due_date": "2023-10-06T00:00:00Z",
  "ai_confidence": 0.92,
  "ai_processed_at": "2023-10-01T12:05:00Z",
  // ... other fields
}
```

### Viewing Productivity Insights
Access productivity insights at `/api/insights`:
```javascript
// GET /api/insights
{
  "id": 1,
  "user_id": 1,
  "period_start": "2023-09-01",
  "period_end": "2023-09-30",
  "completion_rate": 0.75,
  "avg_priority": "medium",
  "top_categories": ["Work", "Personal"],
  "recommendations": [
    "Try to schedule important tasks in the morning",
    "Break large tasks into smaller chunks"
  ],
  "generated_at": "2023-10-01T08:00:00Z",
  "created_at": "2023-10-01T08:00:00Z"
}
```

## Key Components

### Backend Components
- `services/ai_agent_service.py`: Core AI processing logic
- `services/insights_service.py`: Productivity insights generation
- `models/task.py`: Extended Task model with AI fields
- `api/v1/task_router.py`: Task endpoints with AI integration
- `api/v1/insights_router.py`: Insights endpoints

### Frontend Components
- `components/TaskItem.jsx`: Displays AI-enhanced task information
- `components/PriorityBadge.jsx`: Visual indicator for priority
- `components/CategoryTag.jsx`: Displays category tags
- `components/InsightsDashboard.jsx`: Productivity insights visualization
- `app/insights.jsx`: Dedicated insights page
- `services/ai-service.js`: AI-related API calls

## Testing the AI Features

### Unit Tests
```bash
# Backend
cd backend
pytest tests/unit/test_ai_agent_service.py

# Frontend
cd frontend
npm run test
```

### Integration Tests
```bash
# Backend
cd backend
pytest tests/integration/test_task_ai_integration.py

# Frontend
cd frontend
npm run test:integration
```

## Troubleshooting

### AI Processing Not Working
1. Check that AI_PROVIDER is correctly configured in environment variables
2. Verify API keys or model access
3. Look for errors in the application logs

### Slow Response Times
1. The first AI processing request may be slow due to model loading
2. Consider implementing caching for common patterns
3. Monitor resource usage and scale if needed

### Incorrect AI Outputs
1. Review the AI model configuration and parameters
2. Consider adjusting confidence thresholds
3. Check if the input text format affects processing accuracy