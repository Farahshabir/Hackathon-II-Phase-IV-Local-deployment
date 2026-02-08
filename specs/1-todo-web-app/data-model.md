# Data Model for Todo Full-Stack Web Application

## Entity: User

### Fields
- `id` (UUID, Primary Key): Unique identifier for the user
- `email` (String, Unique, Required): User's email address for login
- `password_hash` (String, Required): Hashed password using secure algorithm (bcrypt)
- `created_at` (DateTime, Required): Timestamp when user account was created
- `updated_at` (DateTime, Required): Timestamp when user account was last updated
- `is_active` (Boolean, Default: True): Flag indicating if the account is active

### Relationships
- One-to-Many: A user can have many tasks

### Validation Rules
- Email must be a valid email format
- Email must be unique across all users
- Password must meet minimum strength requirements (handled during registration/login)
- Email cannot be changed after account creation

## Entity: Task

### Fields
- `id` (UUID, Primary Key): Unique identifier for the task
- `user_id` (UUID, Foreign Key, Required): Reference to the owning user
- `title` (String, Required): Brief title of the task (max 255 characters)
- `description` (Text, Optional): Detailed description of the task
- `completed` (Boolean, Default: False): Flag indicating if task is completed
- `created_at` (DateTime, Required): Timestamp when task was created
- `updated_at` (DateTime, Required): Timestamp when task was last updated
- `due_date` (DateTime, Optional): Optional deadline for the task

### Relationships
- Many-to-One: A task belongs to one user

### Validation Rules
- Title must be provided and not empty
- Title length must not exceed 255 characters
- User_id must reference an existing active user
- Description length must not exceed 1000 characters if provided
- Due date must be in the future if provided

## State Transitions

### Task State Transitions
- Pending → Completed: When user marks task as completed
- Completed → Pending: When user unmarks task as completed

### User State Transitions
- Inactive → Active: When user account is activated
- Active → Inactive: When user account is deactivated

## Indexes

### Required Indexes
- Index on `users.email` for efficient login lookups
- Index on `tasks.user_id` for efficient user-specific task queries
- Index on `tasks.completed` for filtering completed tasks
- Composite index on `tasks.user_id` and `tasks.completed` for optimized user-specific completed task queries

## Constraints

### Referential Integrity
- Foreign key constraint on `tasks.user_id` referencing `users.id`
- Cascade delete on user deletion (deletes all associated tasks)

### Data Integrity
- Email uniqueness constraint on `users.email`
- Non-null constraints on required fields
- Check constraint on email format validation