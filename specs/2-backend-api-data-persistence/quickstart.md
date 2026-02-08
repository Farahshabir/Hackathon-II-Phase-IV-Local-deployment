# Quickstart Guide for Backend API & Data Persistence

## Prerequisites

- Python 3.9+ for backend development
- PostgreSQL (local or cloud instance)
- Git for version control

## Environment Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd todo-backend-api
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration
```

## Configuration

### Backend Configuration (.env)
```env
DATABASE_URL=postgresql://user:password@localhost:5432/todo_db
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=30
```

## Running the Application

### 1. Start the Backend
```bash
# From the backend directory
python start_server.py
```

The application will be available at `http://localhost:8000`

## Database Setup

### 1. Install Dependencies
```bash
pip install alembic
```

### 2. Initialize Alembic (first time only)
```bash
alembic init alembic
```

### 3. Create Initial Migration
```bash
alembic revision --autogenerate -m "Initial migration"
```

### 4. Apply Migrations
```bash
alembic upgrade head
```

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks for authenticated user
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/{id}` - Get a specific task
- `PUT /api/tasks/{id}` - Update a task
- `DELETE /api/tasks/{id}` - Delete a task
- `PATCH /api/tasks/{id}/complete` - Toggle task completion status

## Testing

### Backend Tests
```bash
# From the backend directory
pytest
```

## Deployment

### Backend
1. Set production environment variables
2. Run database migrations
3. Start the application server