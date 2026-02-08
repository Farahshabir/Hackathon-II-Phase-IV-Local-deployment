# Todo Full-Stack Web Application – Spec 2 Implementation Plan
Backend API & Data Persistence

## Technical Context

### Feature Overview
This plan outlines the implementation of a secure FastAPI backend with JWT-based request authentication and persistent data storage using Neon Serverless PostgreSQL. The backend enforces strict user-scoped access to all task data, ensuring that users can only access their own tasks.

### Architecture Components
- **Backend Framework**: Python FastAPI
- **ORM**: SQLModel
- **Database**: Neon Serverless PostgreSQL
- **Authentication**: JWT-based with middleware/dependency injection

### Technology Stack
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: JWT
- Communication: REST (JSON over HTTP)
- Spec system: Spec-Kit Plus
- Implementation engine: Claude Code

### Known Unknowns
- JWT validation method (dependency injection vs middleware) - RESOLVED: Using FastAPI dependency injection approach
- Strategy for user ID derivation (JWT claims) - RESOLVED: Extracting user ID from JWT token claims
- Handling of task-not-found vs unauthorized access - RESOLVED: Return 404 Not Found for unauthorized access to prevent enumeration
- Timestamp handling (server-generated vs client-provided) - RESOLVED: Using server-generated timestamps for all created_at and updated_at fields

## Constitution Check

### Compliance Verification
- [x] Spec-first development: Plan derives from approved spec at specs/2-backend-api-data-persistence/spec.md
- [x] Clear separation of concerns: Auth, Backend, Data Persistence layers clearly defined
- [x] Security by design: JWT-based authentication and user isolation planned
- [x] Deterministic and reproducible builds: Plan enables Claude Code generation
- [x] Zero manual coding: Plan structures implementation for Claude Code

### Gate Evaluations
- [x] Technology constraints: All planned technologies comply with constitution
- [x] Security requirements: All planned security measures meet constitutional requirements
- [x] Development workflow: Plan follows Write spec → Generate plan → Break into tasks → Implement
- [x] Success criteria: Plan addresses all success criteria from spec

## Phase 0: Outline & Research

### Research Tasks

#### 1. JWT Validation Method
**Task**: Researched JWT validation approaches in FastAPI (dependency injection vs middleware)
**Decision**: Using FastAPI dependency injection approach
**Rationale**: Provides better flexibility and testability compared to middleware
**Alternatives considered**: Middleware approach, manual validation in each endpoint

#### 2. User ID Derivation Strategy
**Task**: Researched best practices for extracting user ID from JWT claims
**Decision**: Extracting user ID from JWT token claims
**Rationale**: Most secure approach eliminating possibility of user ID spoofing
**Alternatives considered**: Using URL parameter, database lookup

#### 3. Task Access Control Strategy
**Task**: Researched approaches for handling task-not-found vs unauthorized access
**Decision**: Return 404 Not Found for unauthorized access to prevent enumeration
**Rationale**: Prevents attackers from determining if a resource exists but they don't have access
**Alternatives considered**: Return 403 Forbidden, Return 404 Not Found

#### 4. Timestamp Handling
**Task**: Researched best practices for timestamp handling in API responses
**Decision**: Using server-generated timestamps for all created_at and updated_at fields
**Rationale**: Ensures consistency and prevents clients from manipulating creation or update times
**Alternatives considered**: Client-provided timestamps, mixed approach

## Phase 1: Design & Contracts

### 1. Backend Foundation

#### 1.1 FastAPI Project Initialization
- Initialize FastAPI application
- Configure CORS for frontend communication
- Set up environment variables for configuration

#### 1.2 Environment Configuration
- Define environment variables for database connection
- Define JWT secret and algorithm
- Define application settings

#### 1.3 Database Connection Setup
- Configure SQLModel with Neon PostgreSQL
- Set up database session management
- Implement connection pooling

### 2. Data Modeling

#### 2.1 SQLModel User Reference Schema
- Define User model with identifier reference only
- Include email, account status, timestamps
- Implement proper validation and constraints

#### 2.2 SQLModel Task Schema
- Define Task model with required fields: id, title, description, completed, timestamps, owner_id
- Implement proper validation and constraints
- Establish relationship with User model

#### 2.3 Ownership Relationship Definition
- Define foreign key relationship between Task and User
- Implement proper indexing for performance
- Define cascading behaviors if needed

#### 2.4 Indexing and Constraints
- Add indexes for efficient querying by user_id
- Add constraints for data integrity
- Optimize for common query patterns

### 3. Authentication Enforcement

#### 3.1 JWT Extraction from Authorization Header
- Implement middleware or dependency to extract JWT
- Handle malformed or missing tokens
- Validate token format

#### 3.2 JWT Signature and Expiry Validation
- Implement signature verification using secret key
- Check token expiration
- Handle invalid or expired tokens appropriately

#### 3.3 User Identity Extraction
- Extract user ID from JWT claims
- Validate user account status
- Attach user info to request context

#### 3.4 Request Rejection on Auth Failure
- Return 401 Unauthorized for invalid tokens
- Implement proper error responses
- Ensure consistent error handling

### 4. REST API Implementation

#### 4.1 GET /api/tasks (List tasks with user filtering)
- Implement endpoint to list user's tasks only
- Apply user ID filtering from authenticated user
- Support pagination and sorting

#### 4.2 POST /api/tasks (Create task owned by authenticated user)
- Implement endpoint to create new task
- Associate task with authenticated user
- Validate task properties before creation

#### 4.3 GET /api/tasks/{id} (Read task details with ownership enforcement)
- Implement endpoint to retrieve specific task
- Verify task ownership before returning details
- Return 403/404 for non-owned tasks

#### 4.4 PUT /api/tasks/{id} (Update task with ownership enforcement)
- Implement endpoint to update existing task
- Verify task ownership before applying updates
- Return 403/404 for non-owned tasks

#### 4.5 DELETE /api/tasks/{id} (Delete task with ownership enforcement)
- Implement endpoint to delete task
- Verify task ownership before deletion
- Return 403/404 for non-owned tasks

#### 4.6 PATCH /api/tasks/{id}/complete (Toggle task completion)
- Implement endpoint to toggle completion status
- Verify task ownership before updating
- Return 403/404 for non-owned tasks

#### 4.7 Ownership Validation Per Operation
- Implement consistent ownership checks
- Ensure all operations validate user ownership
- Apply uniform error handling

### 5. Error Handling & Responses

#### 5.1 Standardized Error Payloads
- Define consistent error response structure
- Include status, message, and optional details
- Ensure all endpoints follow same pattern

#### 5.2 HTTP Status Code Mapping
- Map specific error conditions to appropriate status codes
- Use 401 for unauthorized access
- Use 403/404 for unauthorized resource access
- Use 422 for validation errors

#### 5.3 Not Found vs Forbidden Behavior
- Implement consistent approach for resource not found vs unauthorized access
- Decide between 403 (Forbidden) and 404 (Not Found) for unauthorized access
- Ensure security by not revealing resource existence

## Phase 2: Implementation Preparation

### 2.1 Development Environment Setup
- Configure project structure with backend directory
- Set up virtual environment and dependencies
- Install required packages (FastAPI, SQLModel, etc.)

### 2.2 Database Initialization
- Create Neon PostgreSQL database
- Set up connection pooling
- Implement database migration strategy

### 2.3 Testing Strategy
- Unit tests for JWT validation
- Integration tests for all API endpoints
- Security tests for data isolation
- Performance tests for response times