# Data Model: AI Agent Integration for Task App

## Overview
This document defines the data models required for the AI agent integration in the Task application. It extends the existing models with AI-generated fields while maintaining backward compatibility.

## Task Model Extension

### Current Fields (from existing model)
- `id`: UUID - Primary key, unique identifier
- `title`: String - The task title/text
- `description`: String (optional) - Detailed description of the task
- `completed`: Boolean - Whether the task is completed
- `created_at`: DateTime - Timestamp when the task was created
- `updated_at`: DateTime - Timestamp when the task was last updated
- `owner_id`: UUID - Foreign key linking to the user who owns the task

### New AI-Generated Fields
- `ai_priority`: Enum('low', 'medium', 'high') (nullable) - Priority assigned by AI based on urgency indicators in the text
- `ai_category`: String (nullable) - Category assigned by AI based on content analysis (e.g., "Work", "Personal", "Errands")
- `ai_due_date`: DateTime (nullable) - Due date extracted by AI from natural language expressions
- `ai_confidence`: Float (0.0-1.0) (nullable) - Confidence score of AI predictions
- `ai_processed_at`: DateTime (nullable) - Timestamp when AI processing was completed

### Validation Rules
- `ai_priority` must be one of 'low', 'medium', or 'high' if provided
- `ai_confidence` must be between 0.0 and 1.0 if provided
- `ai_processed_at` must be greater than or equal to `created_at` if provided
- All AI fields are optional and nullable to maintain backward compatibility

## AI Agent Service Model
- `id`: Integer - Primary key, auto-incrementing
- `name`: String - Name of the AI agent
- `version`: String - Version of the AI model
- `config`: JSON - Configuration parameters for the AI agent
- `created_at`: DateTime - Timestamp when the agent was registered
- `updated_at`: DateTime - Timestamp when the agent was last updated

## Productivity Insights Model
- `id`: Integer - Primary key, auto-incrementing
- `user_id`: Integer - Foreign key linking to the user
- `period_start`: Date - Start date of the insight period
- `period_end`: Date - End date of the insight period
- `completion_rate`: Float - Percentage of tasks completed in the period
- `avg_priority`: String - Average priority level of completed tasks
- `top_categories`: JSON - Most common categories in the period
- `recommendations`: JSON - AI-generated recommendations for productivity improvement
- `generated_at`: DateTime - Timestamp when insights were generated
- `created_at`: DateTime - Timestamp when the record was created

## Relationships
- Task belongs to User (many-to-one)
- ProductivityInsights belongs to User (many-to-one)
- Task has zero or one AI enhancement (one-to-zero-or-one)

## State Transitions
- Task: When created or updated, AI processing is triggered
- Task: After AI processing, AI fields are populated
- ProductivityInsights: Generated periodically based on user activity