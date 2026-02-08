# Todo Full-Stack Web Application – Spec 3 Frontend Web Application & API Integration

## Overview

This specification describes the implementation of a responsive Next.js web application with auth-aware routing and UI state management. The frontend will securely integrate with the backend REST API using JWT tokens, providing a seamless user experience for task management.

### Purpose

Provide a user-friendly, responsive web interface that allows users to manage their tasks with proper authentication, authorization, and data synchronization with the backend API.

### Scope

#### In Scope
- Next.js 16+ App Router project structure
- Public pages: Sign up, Sign in
- Protected pages: Task list, Task creation, Task update and deletion
- Client-side route protection based on auth state
- Frontend API client abstraction
- Automatic attachment of JWT token to all API requests
- Handling of API responses and error states
- UI feedback for loading, success, and failure states
- Responsive layout for desktop and mobile screens
- Unauthenticated users cannot access protected routes
- Authenticated users can view their own task list
- Authenticated users can create new tasks
- Authenticated users can edit and delete existing tasks
- Authenticated users can toggle task completion
- JWT token consistently attached to backend API requests
- 401 Unauthorized responses redirect user to sign-in flow
- UI reflects backend state accurately after mutations
- Application works across common screen sizes

#### Out of Scope
- Advanced UI animations or design systems
- Offline-first or local caching strategies
- Realtime updates or push notifications
- Mobile native apps (iOS / Android)
- Accessibility audits beyond basic usability
- Backend logic embedded in frontend

### Success Criteria

- Unauthenticated users cannot access protected routes with 100% enforcement
- Authenticated users can view their own task list with 99% reliability
- Authenticated users can create new tasks with 99% success rate
- Authenticated users can edit and delete existing tasks with 99% success rate
- Authenticated users can toggle task completion with 99% success rate
- JWT token is consistently attached to backend API requests with 99% reliability
- 401 Unauthorized responses redirect user to sign-in flow with 100% consistency
- UI reflects backend state accurately after mutations with 99% fidelity
- Application works across common screen sizes (mobile, tablet, desktop) with 100% responsiveness
- Page load times remain under 3 seconds for 95% of requests
- All requirements trace directly back to the constitution

## User Scenarios & Testing

### Primary User Scenario
1. User visits the application homepage
2. User navigates to sign up page and creates an account
3. User signs in with their credentials
4. User views their task list
5. User creates a new task
6. User updates an existing task
7. User deletes a task
8. User toggles task completion status
9. User signs out

### Secondary User Scenarios
- Unauthenticated user attempts to access protected route and gets redirected to sign-in
- User's JWT token expires during session and they're redirected to sign-in
- User attempts to perform action that results in API error and sees appropriate feedback
- User accesses application on different device types (mobile, tablet, desktop)

### Testing Approach
- Unit tests for API client and auth state management
- Integration tests for route protection
- End-to-end tests for user workflows
- Cross-browser compatibility tests
- Responsive design tests across screen sizes

## Functional Requirements

### FR-1: Next.js 16+ App Router Project Structure
- System shall use Next.js 16+ with App Router
- System shall not use legacy Pages Router
- System shall organize routes according to App Router conventions
- System shall implement proper code splitting and lazy loading

### FR-2: Public Pages
- System shall provide a sign up page for new users
- System shall provide a sign in page for existing users
- System shall validate user input on both pages
- System shall handle authentication errors appropriately

### FR-3: Protected Pages
- System shall provide a task list page for viewing tasks
- System shall provide a task creation page for adding new tasks
- System shall provide a task update page for editing existing tasks
- System shall provide task deletion functionality
- System shall protect all pages requiring authentication

### FR-4: Client-Side Route Protection
- System shall check authentication state before rendering protected routes
- System shall redirect unauthenticated users to sign-in page
- System shall maintain intended destination after authentication
- System shall handle auth state changes gracefully

### FR-5: Frontend API Client Abstraction
- System shall provide a centralized API client for backend communication
- System shall handle request/response formatting consistently
- System shall manage authentication headers automatically
- System shall provide error handling for API communications

### FR-6: JWT Token Attachment
- System shall automatically attach JWT token to all authenticated API requests
- System shall refresh token when needed
- System shall handle token expiration gracefully
- System shall securely store JWT token in browser

### FR-7: API Response and Error Handling
- System shall handle successful API responses appropriately
- System shall handle API errors with user-friendly messages
- System shall handle network failures gracefully
- System shall provide appropriate feedback for all API operations

### FR-8: UI Feedback States
- System shall provide loading indicators during API requests
- System shall provide success feedback after successful operations
- System shall provide failure feedback after unsuccessful operations
- System shall update UI state to reflect backend changes immediately

### FR-9: Responsive Layout
- System shall adapt layout for different screen sizes
- System shall maintain usability across mobile, tablet, and desktop
- System shall follow responsive design best practices
- System shall provide touch-friendly interfaces on mobile devices

### FR-10: Task Management Operations
- Authenticated users shall be able to view their own task list
- Authenticated users shall be able to create new tasks
- Authenticated users shall be able to edit existing tasks
- Authenticated users shall be able to delete tasks
- Authenticated users shall be able to toggle task completion status

### FR-11: Authentication Flow
- System shall redirect to sign-in when JWT token is invalid/expired
- System shall maintain user session appropriately
- System shall securely manage authentication state
- System shall provide sign-out functionality

### FR-12: Backend State Synchronization
- System shall reflect backend state changes in UI after mutations
- System shall handle optimistic updates where appropriate
- System shall handle conflicts between local and backend state
- System shall provide mechanisms for manual refresh if needed

## Key Entities

### User
- Unique identifier
- Email address
- Authentication status (authenticated/unauthenticated)
- Session information

### Task
- Unique identifier
- Title
- Description
- Completion status
- Creation timestamp
- Update timestamp

## Assumptions

- Backend API endpoints are available and properly secured
- JWT tokens are obtained through authentication with backend
- Network connectivity is available for API communication
- Users have modern browsers supporting Next.js applications
- Better Auth provides reliable authentication state management

## Constraints

- Frontend must use Next.js 16+ with App Router
- No legacy Pages Router usage
- API communication strictly via REST (JSON)
- Authentication state sourced from Better Auth
- No backend logic embedded in frontend
- No manual coding; all implementation via Claude Code
- All requirements must trace directly back to the constitution