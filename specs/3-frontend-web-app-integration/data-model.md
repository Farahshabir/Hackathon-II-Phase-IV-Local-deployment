# Data Model for Frontend Web Application & API Integration

## Entity: User

### Fields
- `id` (string): Unique identifier for the user
- `email` (string): User's email address
- `isAuthenticated` (boolean): Flag indicating if the user is currently authenticated
- `token` (string, optional): JWT token for authenticated requests (stored in httpOnly cookie)

### Relationships
- One-to-Many: A user can have many tasks

### Validation Rules
- Email must be a valid email format
- Email must be unique across all users
- Token must be a valid JWT format when present

## Entity: Task

### Fields
- `id` (string): Unique identifier for the task
- `userId` (string): Reference to the owning user
- `title` (string): Brief title of the task (max 255 characters)
- `description` (string, optional): Detailed description of the task
- `completed` (boolean): Flag indicating if task is completed
- `createdAt` (string): ISO timestamp when task was created
- `updatedAt` (string): ISO timestamp when task was last updated

### Relationships
- Many-to-One: A task belongs to one user

### Validation Rules
- Title must be provided and not empty
- Title length must not exceed 255 characters
- userId must reference an existing user
- Description length must not exceed 1000 characters if provided
- createdAt and updatedAt must be valid ISO timestamps

## State Transitions

### Task State Transitions
- Pending → Completed: When user marks task as completed
- Completed → Pending: When user unmarks task as completed

### User State Transitions
- Unauthenticated → Authenticated: When user logs in successfully
- Authenticated → Unauthenticated: When user logs out or token expires

## UI State Models

### AuthState
- `user`: User object (null if not authenticated)
- `isAuthenticated`: Boolean indicating auth status
- `isLoading`: Boolean indicating if auth state is being determined
- `error`: Error message if auth failed

### TaskState
- `tasks`: Array of Task objects
- `isLoading`: Boolean indicating if tasks are being loaded
- `error`: Error message if task operations failed
- `selectedTaskId`: ID of currently selected task (optional)

### UI Feedback States
- `loading`: Boolean indicating if an operation is in progress
- `successMessage`: Success message to display (optional)
- `errorMessage`: Error message to display (optional)
- `showToast`: Boolean indicating if toast notification should be shown

## Constraints

### Data Integrity
- Non-null constraints on required fields
- Length constraints on text fields
- Format validation for email and timestamps
- Reference integrity between user and task entities