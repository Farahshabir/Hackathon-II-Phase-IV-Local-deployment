# Todo Full-Stack Web Application – Spec 2 Backend API & Data Persistence

## Overview

This specification describes the implementation of a secure FastAPI backend with JWT-based request authentication and persistent data storage using Neon Serverless PostgreSQL. The backend enforces strict user-scoped access to all task data, ensuring that users can only access their own tasks.

### Purpose

Provide a secure, scalable backend API that manages user tasks with proper authentication, authorization, and data isolation between users.

### Scope

#### In Scope
- FastAPI application setup and routing
- SQLModel ORM configuration and database connection
- Database models for User and Task entities
- JWT verification for every API request
- Extraction of authenticated user identity from JWT
- RESTful CRUD endpoints for tasks with ownership enforcement
- Consistent API response and error structure
- All API endpoints require valid JWT token
- Requests without JWT return 401 Unauthorized
- Requests with valid JWT but mismatched user access return 403 or 404
- Tasks are always filtered by authenticated user ID
- Data persists correctly across requests
- API behavior matches REST conventions
- No endpoint allows cross-user data access

#### Out of Scope
- User profile management APIs
- Admin or multi-role APIs
- Soft deletes or task history
- Batch operations or bulk updates
- Realtime APIs (WebSockets, SSE)
- Frontend logic or UI concerns

### Success Criteria

- All API endpoints require a valid JWT token with 99% reliability
- Requests without JWT return 401 Unauthorized with 100% consistency
- Requests with valid JWT but mismatched user access return 403 or 404 with 99% accuracy
- Tasks are always filtered by authenticated user ID with 100% enforcement
- Data persists correctly across requests with 99.9% integrity
- API behavior matches REST conventions with 100% compliance
- No endpoint allows cross-user data access under any circumstances
- API response times remain under 500ms for 95% of requests
- All requirements trace directly back to the constitution

## User Scenarios & Testing

### Primary User Scenario
1. Authenticated user makes request to task API endpoint
2. System validates JWT token from request
3. System extracts user identity from JWT
4. System verifies user has ownership of requested resource
5. System returns appropriate response based on user's permissions

### Secondary User Scenarios
- Unauthenticated user attempts to access task endpoint and receives 401
- User attempts to access another user's task and receives 403/404
- User creates a new task which becomes associated with their account
- User updates/deletes only their own tasks successfully

### Testing Approach
- Unit tests for JWT validation middleware
- Integration tests for all CRUD endpoints
- Security tests to verify user data isolation
- Performance tests to ensure response time requirements

## Functional Requirements

### FR-1: FastAPI Application Setup
- System shall initialize a FastAPI application with proper routing
- System shall configure CORS for frontend communication
- System shall load configuration from environment variables

### FR-2: SQLModel ORM Configuration
- System shall establish connection to Neon Serverless PostgreSQL
- System shall configure SQLModel with appropriate settings
- System shall implement proper session management

### FR-3: Database Models
- System shall define User model with identifier reference only
- System shall define Task model with fields: id, title, description, completed, timestamps, owner_id
- System shall establish proper relationships between models
- System shall implement validation rules for data integrity

### FR-4: JWT Verification
- System shall verify JWT token for every API request
- System shall extract authenticated user identity from JWT
- System shall reject requests with invalid or expired tokens
- System shall return 401 Unauthorized for invalid tokens

### FR-5: User Identity Extraction
- System shall extract user ID from JWT claims
- System shall associate extracted identity with request context
- System shall validate user account status (active/inactive)

### FR-6: Task Listing (User-Scoped)
- Authenticated users shall retrieve only their own tasks
- System shall filter tasks by authenticated user ID
- System shall return tasks in structured format (JSON)
- System shall support pagination for large task lists

### FR-7: Task Creation (Ownership)
- Authenticated users shall create new tasks
- System shall associate created task with authenticated user
- System shall validate task properties before creation
- System shall return created task with ownership information

### FR-8: Task Reading (Ownership Enforcement)
- Authenticated users shall retrieve details of their own tasks
- System shall verify task ownership before returning details
- System shall return 403/404 for non-owned tasks
- System shall return complete task information for owned tasks

### FR-9: Task Updating (Ownership Enforcement)
- Authenticated users shall update only their own tasks
- System shall verify task ownership before applying updates
- System shall return 403/404 for non-owned tasks
- System shall update task properties and return updated information

### FR-10: Task Deletion (Ownership Enforcement)
- Authenticated users shall delete only their own tasks
- System shall verify task ownership before deletion
- System shall return 403/404 for non-owned tasks
- System shall remove task from database upon successful verification

### FR-11: Task Completion Toggle
- Authenticated users shall toggle completion status of their own tasks
- System shall verify task ownership before updating status
- System shall return 403/404 for non-owned tasks
- System shall update completion status and return updated task

### FR-12: Consistent API Response Structure
- System shall return consistent response format for all endpoints
- System shall include status, message, and data fields where appropriate
- System shall return consistent error structure with status and message
- System shall follow REST conventions for HTTP status codes

## Key Entities

### User
- Unique identifier (UUID)
- Email address (unique)
- Account status (active/inactive)
- Account creation timestamp
- Account update timestamp

### Task
- Unique identifier (UUID)
- Owner identifier (foreign key to User)
- Title (string, required)
- Description (optional string)
- Completion status (boolean)
- Creation timestamp
- Update timestamp

## Assumptions

- JWT secret is securely configured in environment variables
- Neon PostgreSQL database is available and properly configured
- FastAPI backend is properly configured with CORS for frontend communication
- Users have valid JWT tokens obtained through authentication process
- Network connectivity is available for database communication

## Constraints

- Backend must be implemented using Python FastAPI only
- ORM must be SQLModel
- Database must be Neon Serverless PostgreSQL
- Authentication verification via JWT only (no session-based auth)
- JWT secret loaded via environment variables
- No frontend logic or UI concerns included
- No manual coding; implementation via Claude Code only
- All requirements must trace directly back to the constitution