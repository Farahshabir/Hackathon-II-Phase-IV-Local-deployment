<!-- SYNC IMPACT REPORT
Version change: 1.1.0 → 1.2.0
Modified principles: None (new principles added)
Added sections: Phase III AI Chatbot Integration section
Removed sections: None
Templates requiring updates:
- .specify/templates/plan-template.md ✅ updated
- .specify/templates/spec-template.md ✅ updated
- .specify/templates/tasks-template.md ✅ updated
- .specify/templates/commands/*.md ⚠ pending
- README.md ⚠ pending
Follow-up TODOs: None
-->
# Todo Full-Stack Web Application Constitution

## Core Principles

### Spec-First Development
All implementation must be preceded by an approved specification; No code implementation without a corresponding feature spec; Features must be clearly defined, testable, and independently reviewable before implementation begins.

### Clear Separation of Concerns
Maintain strict separation between authentication, backend, and frontend layers; Each layer must have well-defined interfaces and responsibilities; Cross-layer dependencies must be minimized and clearly documented.

### Security by Design
Implement security measures from the ground up; JWT-based authentication required for all user interactions; User data isolation must be enforced at both application and database levels.

### Deterministic and Reproducible Builds
All builds must be deterministic and reproducible using Claude Code; Build artifacts must be identical when built from the same source code and dependencies; Environment-specific configurations must be externalized.

### Zero Manual Coding
All code must be generated from specifications and plans using Claude Code; No manual coding is allowed during implementation phase; Changes must be made by updating specs and regenerating code.

## Phase III: AI Chatbot Integration Principles

### Natural Language First
Users interact using plain English; No rigid command syntax is required; The AI chatbot must interpret user intent from conversational input.

### Single Source of Truth
Todos are stored and managed using the existing database and APIs; No duplicate data or parallel logic; The chatbot acts as an interaction layer, not a separate todo system.

### Deterministic Execution
AI interprets intent only; All actions follow strict business rules; The chatbot performs deterministic todo actions via existing APIs.

### Explainable Responses
Every action taken must be confirmed in natural language; The user should understand what changed and why; The chatbot responds in clear, human-readable language.

## Technology Constraints

Frontend: Next.js 16+ (App Router only)
Backend: Python FastAPI
ORM: SQLModel
Database: Neon Serverless PostgreSQL
Authentication: Better Auth (JWT-based)
Communication: REST (JSON over HTTP)
Spec system: Spec-Kit Plus
Implementation engine: Claude Code
AI Integration: Model Context Protocol (MCP) server architecture

## Security Requirements

All API endpoints require a valid JWT (except auth initialization)
Requests without valid token must return 401 Unauthorized
Task ownership must be enforced at query and mutation level
JWT secret must be shared via environment variables only
No hardcoded secrets in code or specs
Every API request must validate user context and enforce data isolation
Chatbot must respect authentication and authorization boundaries
Users can only access their own todos through the chatbot interface

## Development Workflow

Workflow must strictly follow: Write spec → Generate plan → Break into tasks → Implement
Each spec must be independently reviewable and testable
No phase or spec skipping is allowed
Changes require updating the relevant spec first
All functionality must be defined in specs before planning or implementation
Every API endpoint must enforce authenticated user context
All database queries must be user-scoped (no cross-user data access)
JWT tokens must be validated on every protected backend request
Frontend must attach JWT token to every API request
REST API must follow standard HTTP methods and status codes
Errors must be explicit, typed, and handled consistently
Chatbot logic must operate through an MCP-compliant server
Development must follow Agentic Dev Stack workflow: Constitution → Spec → Plan → Tasks → Implementation

## Success Criteria

Users can sign up and sign in successfully
Authenticated users can only see and manage their own tasks
All CRUD operations work via secured REST API
Data persists correctly in Neon PostgreSQL
Frontend is responsive and functional across screen sizes
API rejects unauthorized and cross-user access correctly
Project passes spec review with no missing requirements
Chatbot CRUD actions mirror UI/API behavior
All supported chatbot actions work reliably via natural language
Chatbot errors are handled gracefully
No system crashes due to malformed chat input
Action confirmations are always provided in natural language

## Governance

This constitution supersedes all other development practices for this project; All amendments must be documented, reviewed, and approved before implementation; All pull requests and code reviews must verify compliance with these principles; Code complexity must be justified with clear benefits; Use project documentation for runtime development guidance.

**Version**: 1.2.0 | **Ratified**: 2026-02-08 | **Last Amended**: 2026-02-08
