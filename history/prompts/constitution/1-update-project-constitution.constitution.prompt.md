---
id: 1
title: Update Project Constitution
stage: constitution
date: 2026-02-08
surface: agent
model: Qwen
feature: none
branch: main
user: user
command: /sp.constitution
labels: [constitution, spec, todo-app]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - none
---

## Prompt

Project: Todo Full-Stack Web Application (Phase 2 – Basic Level)

Objective:
Transform a single-user console Todo app into a secure, multi-user, full-stack web application with persistent storage using Spec-Driven Development and Agentic Dev Stack workflow.

Core principles:
- Spec-first development (no implementation without an approved spec)
- Clear separation of concerns (Auth, Backend, Frontend)
- Security by design (JWT-based authentication and user isolation)
- Deterministic and reproducible builds via Claude Code
- Zero manual coding; all code generated from specs and plans

Key standards:
- All functionality must be defined in specs before planning or implementation
- Every API endpoint must enforce authenticated user context
- All database queries must be user-scoped (no cross-user data access)
- JWT tokens must be validated on every protected backend request
- Frontend must attach JWT token to every API request
- REST API must follow standard HTTP methods and status codes
- Errors must be explicit, typed, and handled consistently

Technology constraints:
- Frontend: Next.js 16+ (App Router only)
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth (JWT-based)
- Communication: REST (JSON over HTTP)
- Spec system: Spec-Kit Plus
- Implementation engine: Claude Code

Security constraints:
- All API endpoints require a valid JWT (except auth initialization)
- Requests without valid token must return 401 Unauthorized
- Task ownership must be enforced at query and mutation level
- JWT secret must be shared via environment variables only
- No hardcoded secrets in code or specs

Process constraints:
- Workflow must strictly follow:
  Write spec → Generate plan → Break into tasks → Implement
- Each spec must be independently reviewable and testable
- No phase or spec skipping is allowed
- Changes require updating the relevant spec first

Success criteria:
- Users can sign up and sign in successfully
- Authenticated users can only see and manage their own tasks
- All CRUD operations work via secured REST API
- Data persists correctly in Neon PostgreSQL
- Frontend is responsive and functional across screen sizes
- API rejects unauthorized and cross-user access correctly
- Project passes spec review with no missing requirements

## Response snapshot

Updated the constitution file with project-specific details for the Todo Full-Stack Web Application, including core principles, technology constraints, security requirements, development workflow, and success criteria.

## Outcome

- ✅ Impact: Updated project constitution with specific requirements for the Todo Full-Stack Web Application
- 🧪 Tests: none
- 📁 Files: .specify/memory/constitution.md
- 🔁 Next prompts: none
- 🧠 Reflection: The constitution now properly reflects the requirements for the multi-user web application with authentication, proper tech stack, and security considerations.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): not applicable
- Prompt variant (if applicable): not applicable
- Next experiment (smallest change to try): not applicable