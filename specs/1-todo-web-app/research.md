# Research Findings for Todo Full-Stack Web Application

## 1. JWT Validation Strategy

**Decision**: Use FastAPI dependency injection approach for JWT validation
**Rationale**: Dependency injection provides better flexibility and testability compared to middleware. It allows specific endpoints to require authentication while leaving others public. It also integrates well with FastAPI's type hints and automatic documentation generation.
**Alternatives considered**: 
- Middleware approach: Applied globally to all endpoints, harder to exclude specific endpoints
- Manual validation in each endpoint: Repetitive and error-prone

## 2. Frontend Token Storage

**Decision**: Store JWT in httpOnly cookies with secure flags
**Rationale**: Storing tokens in httpOnly cookies provides protection against XSS attacks. Combined with secure flags and SameSite attributes, this approach offers strong security for token storage in web applications.
**Alternatives considered**:
- localStorage: Vulnerable to XSS attacks
- sessionStorage: Also vulnerable to XSS attacks
- Memory storage: Tokens lost on page refresh but safer from XSS

## 3. User ID Derivation Method

**Decision**: Extract user ID from JWT token claims in FastAPI dependency
**Rationale**: Extracting user ID from the JWT token itself is the most secure approach as it eliminates the possibility of user ID spoofing through URL parameters. The token acts as proof of authentication.
**Alternatives considered**:
- Using URL parameter: Vulnerable to user ID manipulation
- Using database lookup: Less efficient and introduces additional complexity

## 4. Error Response Structure

**Decision**: Implement consistent JSON error response format with status, message, and timestamp
**Rationale**: A consistent error response structure makes it easier for frontend applications to handle errors predictably. Using a standard format improves debugging and monitoring capabilities.
**Format example**:
```json
{
  "status": "error",
  "message": "Error description",
  "timestamp": "2023-01-01T12:00:00Z"
}
```
**Alternatives considered**:
- Raw error messages: Harder to parse and handle programmatically
- Different formats per endpoint: Creates inconsistency and confusion

## 5. Database Schema Normalization

**Decision**: Apply 3rd Normal Form (3NF) with appropriate indexing for performance
**Rationale**: 3NF eliminates redundancy while maintaining data integrity. For a todo application, this means separating users and tasks appropriately, with foreign key relationships. Proper indexing on user_id for task filtering ensures optimal performance.
**Schema outline**:
- users table: id, email, password_hash, created_at
- tasks table: id, user_id (FK), title, description, completed, created_at, updated_at
**Alternatives considered**:
- Denormalized approach: Could improve read performance but increases complexity and risk of data inconsistency
- Higher normal forms: Would add unnecessary complexity for this use case