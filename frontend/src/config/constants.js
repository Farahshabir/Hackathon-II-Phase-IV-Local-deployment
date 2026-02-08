// frontend/src/config/constants.js

// Application Constants
export const APP_CONSTANTS = {
  // API Response Format
  SUCCESS_STATUS: "success",
  ERROR_STATUS: "error",

  // Default Values
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,

  // Token Constants
  TOKEN_TYPE_ACCESS: "access",
  TOKEN_TYPE_REFRESH: "refresh",

  // User Roles
  ROLE_USER: "user",
  ROLE_ADMIN: "admin",

  // Task Status
  TASK_PENDING: "pending",
  TASK_COMPLETED: "completed"
};

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
  TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 3
};

// Storage Keys
export const STORAGE_KEYS = {
  JWT_TOKEN: process.env.NEXT_PUBLIC_JWT_STORAGE_KEY || "todo_app_jwt"
};

// Route Configuration
export const ROUTES = {
  HOME: "/",
  SIGNUP: "/signup",
  SIGNIN: "/signin",
  DASHBOARD: "/dashboard",
  TASKS: "/tasks",
  TASKS_CREATE: "/tasks/create",
  TASK_DETAIL: (id) => `/tasks/${id}`
};