# Todo Full-Stack Web Application – Phase 2 (Basic Level) Specification

## Overview

This specification describes the transformation of a single-user console Todo application into a secure, multi-user web application with persistent storage. The application will implement JWT-based authentication across frontend and backend, with strict user data isolation and a clear separation of concerns between authentication, backend, and frontend layers.

### Purpose

Enable multiple users to securely manage their individual todo lists through a web interface with persistent storage, while maintaining strict data isolation between users.

### Scope

#### In Scope
- User signup and signin functionality using Better Auth
- JWT token issuance and usage for authenticated requests
- FastAPI backend with JWT verification middleware
- SQLModel-based data models for users and tasks
- REST API endpoints for task CRUD operations
- Enforced task ownership (users only access their own data)
- Responsive frontend UI built with Next.js App Router
- Frontend API client attaching JWT to every request
- Proper handling of unauthorized (401) and forbidden access
- Neon Serverless PostgreSQL for persistent storage

#### Out of Scope
- AI chatbot or natural language task control (Phase 3)
- Advanced features like task labels, priorities, or reminders
- Role-based access control (admin/moderator)
- Realtime updates (WebSockets, SSE)
- Mobile native applications

### Success Criteria

- A user can register and log in successfully with 95% success rate
- JWT token is issued and stored securely on the frontend with 99% reliability
- All API endpoints reject unauthenticated requests with appropriate 401 status codes
- Authenticated users can create, view, update, and delete their own tasks with 99% success rate
- Tasks persist correctly in Neon PostgreSQL with 99.9% data integrity
- No cross-user data access is possible under any circumstances
- Page load times remain under 2 seconds for 95% of requests
- All requirements trace directly back to the constitution

## User Scenarios & Testing

### Primary User Scenario
1. New user visits the application
2. User registers with email and password
3. User receives JWT token and is logged in automatically
4. User creates a new task
5. User views their task list, seeing only their own tasks
6. User updates and deletes tasks as needed
7. User logs out, ending their session

### Secondary User Scenarios
- Returning user logs in with existing credentials
- User attempts to access unauthorized resources and receives appropriate error
- User modifies task completion status
- User attempts to access another user's tasks and is denied access

### Testing Approach
- Unit tests for all API endpoints
- Integration tests for authentication flow
- End-to-end tests for user registration and task management
- Security tests to verify user data isolation
- Load testing to ensure performance requirements

## Functional Requirements

### FR-1: User Registration
- System shall allow new users to register with email and password
- System shall validate email format and password strength
- System shall store user credentials securely using industry-standard hashing
- System shall issue a JWT token upon successful registration

### FR-2: User Authentication
- System shall allow registered users to sign in with email and password
- System shall verify credentials against stored values
- System shall issue a JWT token upon successful authentication
- System shall return appropriate error messages for failed authentication

### FR-3: JWT Token Management
- System shall validate JWT tokens on all protected endpoints
- System shall reject requests with invalid or expired tokens
- System shall return 401 Unauthorized status for invalid requests
- Frontend shall store JWT tokens securely in browser storage

### FR-4: Task Creation
- Authenticated users shall be able to create new tasks
- System shall associate each task with the authenticated user
- System shall validate task properties (title, description, etc.)
- System shall persist tasks to Neon PostgreSQL database

### FR-5: Task Retrieval
- Authenticated users shall be able to retrieve their own tasks only
- System shall filter tasks by the authenticated user's ID
- System shall return tasks in a structured format (JSON)
- System shall support pagination for large task lists

### FR-6: Task Modification
- Authenticated users shall be able to update their own tasks
- System shall verify that the user owns the task being modified
- System shall update task properties in the database
- System shall return updated task information

### FR-7: Task Deletion
- Authenticated users shall be able to delete their own tasks
- System shall verify that the user owns the task being deleted
- System shall remove the task from the database
- System shall return confirmation of deletion

### FR-8: Task Completion Status
- Authenticated users shall be able to toggle task completion status
- System shall update the completion status in the database
- System shall return updated task information
- System shall maintain the user ownership constraint

### FR-9: Data Isolation
- System shall prevent users from accessing tasks belonging to other users
- System shall enforce user ownership at the API level
- System shall validate user permissions for all task operations
- System shall return 403 Forbidden for unauthorized access attempts

### FR-10: Frontend Interface
- System shall provide a responsive web interface for task management
- Interface shall work across different device sizes (mobile, tablet, desktop)
- Interface shall display appropriate error messages to users
- Interface shall handle authentication state appropriately

## Key Entities

### User
- Unique identifier (UUID)
- Email address (unique)
- Password (hashed)
- Account creation timestamp
- Account status (active/inactive)

### Task
- Unique identifier (UUID)
- Owner identifier (foreign key to User)
- Title (string, required)
- Description (optional string)
- Creation timestamp
- Completion status (boolean)
- Completion timestamp (optional)
- Priority level (optional enum)

## Assumptions

- Users have access to a modern web browser supporting JavaScript
- Internet connectivity is available for frontend-backend communication
- Neon PostgreSQL database is available and properly configured
- JWT secret key is securely configured in environment variables
- Better Auth is properly integrated with the Next.js frontend
- FastAPI backend is properly configured with CORS for frontend communication

## Constraints

- No manual coding; all implementation via Claude Code
- Must follow Spec → Plan → Tasks → Implement workflow
- Backend must be FastAPI + SQLModel only
- Frontend must use Next.js 16+ App Router
- Auth must rely on Better Auth with JWT (no custom auth system)
- Communication strictly via REST (JSON)
- All requirements must trace directly back to the constitution