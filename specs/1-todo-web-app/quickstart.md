# Quickstart Guide for Todo Full-Stack Web Application

## Prerequisites

- Node.js 18+ for frontend development
- Python 3.9+ for backend development
- PostgreSQL (local or cloud instance)
- Git for version control

## Environment Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd todo-fullstack-app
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

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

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

### Frontend Configuration (.env)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_JWT_STORAGE_KEY=todo_app_jwt
```

## Running the Application

### 1. Start the Backend
```bash
# From the backend directory
uvicorn main:app --reload --port 8000
```

### 2. Start the Frontend
```bash
# From the frontend directory
npm run dev
```

The application will be available at `http://localhost:3000`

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

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and get JWT token

### Tasks
- `GET /tasks` - Get all tasks for authenticated user
- `POST /tasks` - Create a new task
- `GET /tasks/{id}` - Get a specific task
- `PUT /tasks/{id}` - Update a task
- `DELETE /tasks/{id}` - Delete a task

## Testing

### Backend Tests
```bash
# From the backend directory
pytest
```

### Frontend Tests
```bash
# From the frontend directory
npm test
```

## Deployment

### Backend
1. Set production environment variables
2. Run database migrations
3. Start the application server

### Frontend
1. Build the application: `npm run build`
2. Serve the static files using your preferred web server