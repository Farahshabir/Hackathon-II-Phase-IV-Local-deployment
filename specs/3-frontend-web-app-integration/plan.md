# Todo Full-Stack Web Application – Spec 3 Implementation Plan
Frontend Web Application & API Integration

## Technical Context

### Feature Overview
This plan outlines the implementation of a responsive Next.js web application with auth-aware routing and UI state management. The frontend will securely integrate with the backend REST API using JWT tokens, providing a seamless user experience for task management.

### Architecture Components
- **Frontend Framework**: Next.js 16+ with App Router
- **Authentication**: Better Auth
- **API Client**: Custom abstraction for backend communication
- **Styling**: Responsive design with Tailwind CSS

### Technology Stack
- Frontend: Next.js 16+ (App Router)
- Authentication: Better Auth
- Styling: Tailwind CSS
- API Communication: REST (JSON over HTTP)
- Spec system: Spec-Kit Plus
- Implementation engine: Claude Code

### Known Unknowns
- Token storage and retrieval strategy - RESOLVED: Using httpOnly cookies with secure flags
- Auth state hydration on page reload - RESOLVED: Server-side checking with client-side fallback
- Error-handling pattern for API failures - RESOLVED: Centralized error handling with toast notifications
- Navigation flow after auth state changes - RESOLVED: Next.js router with programmatic navigation

## Constitution Check

### Compliance Verification
- [x] Spec-first development: Plan derives from approved spec at specs/3-frontend-web-app-integration/spec.md
- [x] Clear separation of concerns: Frontend, Auth, API layers clearly defined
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

#### 1. Token Storage Strategy
**Task**: Researched best practices for JWT token storage in Next.js applications
**Decision**: Using httpOnly cookies with secure flags
**Rationale**: Provides protection against XSS attacks when combined with secure flags and SameSite attributes
**Alternatives considered**: localStorage, sessionStorage, memory storage

#### 2. Auth State Hydration
**Task**: Researched approaches for hydrating auth state on page reload in Next.js App Router
**Decision**: Server-side checking with client-side fallback
**Rationale**: Using Next.js App Router, we can check auth state on the server side during SSR/SSG and pass the state to the client
**Alternatives considered**: Client-side only, Server-side only

#### 3. Error Handling Pattern
**Task**: Researched best practices for handling API failures in Next.js applications
**Decision**: Centralized error handling with toast notifications
**Rationale**: A centralized error handler can intercept API failures and display user-friendly messages via toast notifications
**Alternatives considered**: Inline error handling, Modal-based errors

#### 4. Navigation Flow After Auth Changes
**Task**: Researched best practices for navigation flow after auth state changes in Next.js
**Decision**: Next.js router with programmatic navigation
**Rationale**: The Next.js router provides a clean way to programmatically navigate users after authentication events
**Alternatives considered**: Redirect via response headers, Manual URL manipulation

## Phase 1: Design & Contracts

### 1. Frontend Foundation

#### 1.1 Next.js App Router Setup
- Initialize Next.js project with App Router
- Configure project structure (app/, components/, lib/, etc.)
- Set up basic ESLint and Prettier configuration

#### 1.2 Global Layout and Providers
- Create root layout with common UI elements
- Implement theme/provider patterns
- Set up global styles and Tailwind CSS

#### 1.3 Environment Variable Configuration
- Define environment variables for API endpoints
- Set up configuration for different environments
- Implement secure handling of sensitive values

### 2. Authentication Flow

#### 2.1 Signup and Signin Pages
- Create signup page with form validation
- Create signin page with form validation
- Implement form submission handlers
- Add error handling for auth failures

#### 2.2 Auth State Management
- Integrate Better Auth for state management
- Implement auth context/provider pattern
- Handle auth state changes and persistence

#### 2.3 Redirect Logic After Authentication
- Implement redirect after successful login
- Preserve intended destination after authentication
- Handle redirect after logout

#### 2.4 Logout Handling
- Implement logout functionality
- Clear auth state and tokens
- Redirect to appropriate page after logout

### 3. Route Protection

#### 3.1 Public vs Protected Route Boundaries
- Define which routes are public vs protected
- Create route protection utilities
- Implement boundary checks

#### 3.2 Auth Guard Logic
- Implement auth guard component/wrapper
- Check authentication status before rendering protected content
- Handle unauthorized access attempts

#### 3.3 Unauthorized Access Redirection
- Redirect unauthenticated users to sign-in page
- Preserve intended destination after authentication
- Handle redirect with appropriate messaging

### 4. API Client Integration

#### 4.1 Centralized API Client Abstraction
- Create centralized API client module
- Implement request/response handling
- Add base URL configuration

#### 4.2 JWT Token Attachment to Headers
- Automatically attach JWT token to authenticated requests
- Handle token refresh when needed
- Implement token validation

#### 4.3 Base URL and Error Normalization
- Configure base URL for API endpoints
- Normalize error responses from API
- Implement consistent error handling

### 5. Task UI Implementation

#### 5.1 Task List View
- Create task list component
- Implement task display with completion status
- Add loading and empty states

#### 5.2 Task Creation Form
- Create task creation form with validation
- Implement submission handler
- Add success/error feedback

#### 5.3 Task Update and Delete Actions
- Create task update form
- Implement delete functionality with confirmation
- Add optimistic updates where appropriate

#### 5.4 Completion Toggle UI
- Create toggle component for task completion
- Implement state update logic
- Handle API communication for status changes

#### 5.5 Loading and Empty States
- Implement loading indicators
- Create empty state components
- Handle various UI states appropriately

### 6. Error & State Handling

#### 6.1 Handling 401 Unauthorized Responses
- Detect 401 responses from API
- Redirect to sign-in page
- Clear auth state appropriately

#### 6.2 User-Friendly Error Messaging
- Create error message components
- Implement error display logic
- Handle different error types appropriately

#### 6.3 Optimistic vs Confirmed UI Updates
- Implement optimistic updates for better UX
- Handle rollback on API failures
- Maintain consistency between UI and backend state

## Phase 2: Implementation Preparation

### 2.1 Development Environment Setup
- Configure project structure with frontend directory
- Set up Next.js development environment
- Install required dependencies

### 2.2 API Integration Strategy
- Define API endpoint mappings
- Create API client with proper error handling
- Implement authentication flow

### 2.3 Testing Strategy
- Unit tests for API client
- Integration tests for auth flow
- E2E tests for user workflows
- Responsive design tests