# Research Findings for Backend API & Data Persistence

## 1. JWT Validation Method

**Decision**: Use FastAPI dependency injection approach for JWT validation
**Rationale**: Dependency injection provides better flexibility and testability compared to middleware. It allows specific endpoints to require authentication while leaving others public. It also integrates well with FastAPI's type hints and automatic documentation generation.
**Alternatives considered**: 
- Middleware approach: Applied globally to all endpoints, harder to exclude specific endpoints
- Manual validation in each endpoint: Repetitive and error-prone

## 2. User ID Derivation Strategy

**Decision**: Extract user ID from JWT token claims in FastAPI dependency
**Rationale**: Extracting user ID from the JWT token itself is the most secure approach as it eliminates the possibility of user ID spoofing through URL parameters. The token acts as proof of authentication.
**Alternatives considered**:
- Using URL parameter: Vulnerable to user ID manipulation
- Using database lookup: Less efficient and introduces additional complexity

## 3. Task Access Control Strategy

**Decision**: Return 404 Not Found for unauthorized access attempts to prevent user enumeration
**Rationale**: Returning 404 instead of 403 prevents attackers from determining if a resource exists but they don't have access, or if the resource doesn't exist at all. This reduces information leakage.
**Alternatives considered**:
- Return 403 Forbidden: Clearly indicates the resource exists but access is denied
- Return 404 Not Found: Prevents user enumeration but might confuse legitimate users

## 4. Timestamp Handling

**Decision**: Use server-generated timestamps for all created_at and updated_at fields
**Rationale**: Server-generated timestamps ensure consistency and prevent clients from manipulating creation or update times. This approach also simplifies validation and ensures accurate audit trails.
**Alternatives considered**:
- Client-provided timestamps: Allows more flexibility but introduces security concerns
- Mixed approach: Some timestamps client-provided, others server-generated (more complex)