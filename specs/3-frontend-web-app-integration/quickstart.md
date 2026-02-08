# Quickstart Guide for Frontend Web Application & API Integration

## Prerequisites

- Node.js 18+ for frontend development
- npm or yarn package manager
- Git for version control
- Access to the backend API (running locally or deployed)

## Environment Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd todo-frontend-app
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Configuration
```bash
# Copy the example environment file
cp .env.example .env.local

# Edit the environment variables
# NEXT_PUBLIC_API_URL=http://localhost:8000 (or your backend API URL)
# NEXT_PUBLIC_JWT_STORAGE_KEY=your-jwt-storage-key
```

## Running the Application

### 1. Development Mode
```bash
# Start the development server
npm run dev
# or
yarn dev

# The application will be available at http://localhost:3000
```

### 2. Production Build
```bash
# Build the application for production
npm run build
# or
yarn build

# Start the production server
npm start
# or
yarn start
```

## Project Structure

```
todo-frontend-app/
├── app/                 # Next.js App Router pages
│   ├── (auth)/          # Authentication pages (signup, signin)
│   │   ├── signup/
│   │   └── signin/
│   ├── dashboard/       # Protected dashboard page
│   ├── tasks/           # Protected tasks pages
│   │   ├── create/
│   │   ├── [id]/
│   │   └── edit/[id]/
│   ├── layout.js        # Root layout
│   ├── page.js          # Homepage
│   └── globals.css      # Global styles
├── components/          # Reusable UI components
│   ├── auth/            # Authentication components
│   ├── tasks/           # Task-related components
│   ├── ui/              # Generic UI components (buttons, modals, etc.)
│   └── providers/       # Context providers
├── lib/                 # Utility functions and API client
│   ├── api-client.js    # Centralized API client
│   ├── auth.js          # Authentication utilities
│   └── utils.js         # General utility functions
├── contexts/            # React context providers
│   └── auth-context.js  # Authentication state management
├── hooks/               # Custom React hooks
│   ├── use-auth.js      # Authentication hook
│   └── use-task.js      # Task management hook
└── public/              # Static assets
```

## Key Features

### Authentication Flow
- Signup and signin pages with form validation
- Protected routes that require authentication
- Automatic redirection based on auth state
- JWT token management with secure storage

### Task Management
- Create, read, update, and delete tasks
- Toggle task completion status
- Responsive UI for all device sizes
- Loading and error states handling

### API Integration
- Centralized API client for all backend communication
- Automatic JWT token attachment to requests
- Consistent error handling and user feedback
- Optimistic UI updates where appropriate

## API Client Usage

### Making API Requests
```javascript
import { apiClient } from '@/lib/api-client';

// Get user's tasks
const tasks = await apiClient.get('/tasks');

// Create a new task
const newTask = await apiClient.post('/tasks', {
  title: 'New task',
  description: 'Task description'
});

// Update a task
const updatedTask = await apiClient.put('/tasks/123', {
  title: 'Updated task',
  completed: true
});

// Delete a task
await apiClient.delete('/tasks/123');
```

### Handling Authentication
```javascript
import { useAuth } from '@/contexts/auth-context';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  // Check if user is authenticated
  if (!isAuthenticated) {
    return <div>Please sign in</div>;
  }
  
  return <div>Welcome, {user.email}!</div>;
}
```

## Testing

### Running Tests
```bash
# Run all tests
npm test
# or
yarn test

# Run tests in watch mode
npm test -- --watch
# or
yarn test --watch

# Run end-to-end tests
npm run test:e2e
# or
yarn test:e2e
```

## Deployment

### Vercel (Recommended)
```bash
# Deploy to Vercel
npm install -g vercel
vercel --prod
```

### Other Platforms
- Netlify: `npm run build` and deploy the `out/` directory
- AWS Amplify: Connect your GitHub repo and configure build settings
- Any Node.js hosting: Deploy the built application and serve it with Node.js