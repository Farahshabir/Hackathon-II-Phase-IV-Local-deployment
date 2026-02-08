---
name: backend-skill
description: Generate backend API routes, handle requests and responses, and connect application logic to the database.
---

# Backend Skill

## Instructions

1. **API Route Generation**
   - Define clear, RESTful routes
   - Use proper HTTP methods (GET, POST, PUT, DELETE)
   - Group routes by resource
   - Apply consistent URL naming conventions

2. **Request Handling**
   - Parse and validate incoming request data
   - Handle query parameters, path parameters, and request bodies
   - Reject invalid or malformed requests early
   - Keep request logic thin and focused

3. **Response Handling**
   - Return consistent response structures
   - Use appropriate HTTP status codes
   - Separate success and error responses clearly
   - Avoid leaking internal implementation details

4. **Database Connection**
   - Establish and manage database connections safely
   - Use environment-based configuration for DB credentials
   - Integrate database operations via a data access layer
   - Handle connection errors gracefully

5. **Integration with Business Logic**
   - Delegate core logic to services or handlers
   - Avoid embedding business rules directly in routes
   - Keep controllers lightweight and readable

## Best Practices
- Follow REST conventions consistently
- Validate all inputs before database interaction
- Use dependency injection where possible
- Keep database access isolated from route definitions
- Return predictable and documented responses
- Log errors without exposing sensitive data

## Example Structure (Conceptual)

```text
Request → Route Handler → Validation → Business Logic
        → Database Operation → Response Formatting → Client
