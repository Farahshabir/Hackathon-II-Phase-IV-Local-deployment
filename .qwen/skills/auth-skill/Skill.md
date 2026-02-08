---
name: auth-skill
description: Handle secure user authentication including signup, signin, password hashing, JWT tokens, and Better Auth integration.
---

# Auth Skill

## Instructions

1. **User Signup**
   - Validate user input (email, password, required fields)
   - Hash passwords securely before storage
   - Prevent duplicate user accounts
   - Enforce strong password requirements

2. **User Signin**
   - Verify credentials securely
   - Compare hashed passwords safely
   - Handle failed login attempts gracefully
   - Return clear authentication responses

3. **Password Handling**
   - Use industry-standard hashing algorithms
   - Never store or log plaintext passwords
   - Support password update and reset flows
   - Apply salting and proper cost factors

4. **JWT Token Management**
   - Generate access tokens on successful authentication
   - Sign tokens securely with environment-based secrets
   - Include minimal required claims
   - Validate tokens on protected routes
   - Handle token expiration correctly

5. **Better Auth Integration**
   - Follow Better Auth recommended configuration
   - Integrate signup and signin flows using Better Auth APIs
   - Ensure compatibility with existing auth logic
   - Maintain clear separation between auth provider and app logic

## Best Practices
- Follow the principle of least privilege
- Validate all user input before processing
- Use environment variables for secrets and keys
- Keep authentication logic isolated from business logic
- Fail securely and provide non-revealing error messages
- Prefer stateless authentication where applicable

## Example Flow (Conceptual)

```text
User Signup:
Input → Validation → Password Hashing → User Creation → Success Response

User Signin:
Input → Validation → Password Verification → JWT Issued → Authenticated State

Protected Request:
JWT → Token Verification → Authorization Check → Access Granted
