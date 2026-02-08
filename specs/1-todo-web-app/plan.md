# Todo Full-Stack Web Application – Phase 2 Implementation Plan

## Technical Context

### Feature Overview
The Todo Full-Stack Web Application is a multi-user web application that allows users to securely manage their individual todo lists with persistent storage. The application implements JWT-based authentication across frontend and backend, with strict user data isolation and a clear separation of concerns between authentication, backend, and frontend layers.

### Architecture Components
- **Frontend**: Next.js 16+ with App Router
- **Backend**: Python FastAPI
- **ORM**: SQLModel
- **Database**: Neon Serverless PostgreSQL
- **Authentication**: Better Auth (JWT-based)

### Technology Stack
- Frontend: Next.js 16+ (App Router only)
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth (JWT-based)
- Communication: REST (JSON over HTTP)
- Spec system: Spec-Kit Plus
- Implementation engine: Claude Code

### Known Unknowns
- JWT validation strategy (middleware vs dependency) - RESOLVED: Using FastAPI dependency injection approach
- Token storage approach on frontend - RESOLVED: Using httpOnly cookies with secure flags
- User ID derivation (JWT vs URL param) - RESOLVED: Extracting user ID from JWT token claims
- Error response structure consistency - RESOLVED: Using consistent JSON format with status, message, and timestamp
- Database schema normalization level - RESOLVED: Applying 3rd Normal Form (3NF) with appropriate indexing

## Constitution Check

### Compliance Verification
- [x] Spec-first development: Plan derives from approved spec at specs/1-todo-web-app/spec.md
- [x] Clear separation of concerns: Auth, Backend, Frontend layers clearly defined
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

#### 1. JWT Validation Strategy
**Task**: Research JWT validation approaches in FastAPI (middleware vs dependency injection)
**Decision**: [To be filled in research.md]
**Rationale**: [To be filled in research.md]
**Alternatives considered**: [To be filled in research.md]

#### 2. Frontend Token Storage
**Task**: Research secure token storage options for Next.js applications
**Decision**: [To be filled in research.md]
**Rationale**: [To be filled in research.md]
**Alternatives considered**: [To be filled in research.md]

#### 3. User ID Derivation Method
**Task**: Research best practices for deriving user ID from JWT tokens in API endpoints
**Decision**: [To be filled in research.md]
**Rationale**: [To be filled in research.md]
**Alternatives considered**: [To be filled in research.md]

#### 4. Error Response Structure
**Task**: Research consistent error response patterns for REST APIs
**Decision**: [To be filled in research.md]
**Rationale**: [To be filled in research.md]
**Alternatives considered**: [To be filled in research.md]

#### 5. Database Schema Normalization
**Task**: Research appropriate normalization levels for user and task data models
**Decision**: [To be filled in research.md]
**Rationale**: [To be filled in research.md]
**Alternatives considered**: [To be filled in research.md]

## Phase 1: Design & Contracts

### 1. Authentication & Identity Layer

#### 1.1 Better Auth Configuration
- Configure Better Auth for Next.js frontend
- Set up JWT token issuance with appropriate expiration
- Configure shared secret for JWT signing/verification

#### 1.2 JWT Issuance and Expiry
- Define JWT payload structure with user ID and claims
- Set appropriate token expiration times
- Plan refresh token mechanism if needed

#### 1.3 Frontend Token Handling
- Implement secure token storage in browser
- Create API client that attaches JWT to requests
- Handle token expiration and refresh

### 2. Backend API & Persistence

#### 2.1 FastAPI App Setup
- Initialize FastAPI application
- Configure CORS for frontend communication
- Set up environment variables for configuration

#### 2.2 SQLModel Models
- Design User model with email, hashed password, etc.
- Design Task model with user relationship, title, description, etc.
- Implement proper validation and constraints

#### 2.3 JWT Verification Logic
- Implement JWT verification middleware
- Create dependency for extracting user ID from token
- Handle invalid/expired token scenarios

#### 2.4 User-Scoped CRUD Endpoints
- Create GET /tasks (filtered by authenticated user)
- Create POST /tasks (associate with authenticated user)
- Create PUT /tasks/{id} (verify ownership before update)
- Create DELETE /tasks/{id} (verify ownership before deletion)

### 3. Frontend Application

#### 3.1 App Router Layout
- Create protected layout wrapper
- Implement auth-aware routing
- Design global error handling

#### 3.2 Auth-Aware Routing
- Protect routes requiring authentication
- Redirect unauthenticated users to login
- Implement role-based access if needed

#### 3.3 Task UI Components
- Design task list component
- Create task creation form
- Implement task editing/deletion controls
- Add task completion toggling

#### 3.4 API Integration and Error Handling
- Connect UI components to backend API
- Handle 401 (Unauthorized) responses
- Handle 403 (Forbidden) responses
- Display appropriate user feedback

## Phase 2: Implementation Preparation

### 2.1 Development Environment Setup
- Configure project structure with separate frontend/backend directories
- Set up environment variables for development
- Install required dependencies

### 2.2 Database Initialization
- Create Neon PostgreSQL database
- Set up connection pooling
- Implement database migration strategy

### 2.3 Testing Strategy
- Unit tests for API endpoints
- Integration tests for authentication flow
- End-to-end tests for user scenarios
- Security tests for data isolation

## Implementation Timeline

### Week 1: Foundation
- Set up project structure
- Implement authentication layer
- Create basic database models

### Week 2: Backend API
- Develop REST API endpoints
- Implement JWT verification
- Add user-scoped data access

### Week 3: Frontend Development
- Create Next.js application
- Implement authentication UI
- Connect to backend API

### Week 4: Integration & Testing
- Integrate frontend and backend
- Conduct security testing
- Perform user acceptance testing