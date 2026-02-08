// frontend/src/contexts/task-context.js
import React, { createContext, useContext, useReducer } from 'react';
import { useUser } from './user-context';

const TaskContext = createContext();

const initialState = {
  tasks: [],
  selectedTaskId: null,
  isLoading: false,
  error: null
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'SET_TASKS':
      return {
        ...state,
        tasks: action.payload,
        isLoading: false,
        error: null
      };
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
        isLoading: false,
        error: null
      };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task => 
          task.id === action.payload.id ? action.payload : task
        ),
        isLoading: false,
        error: null
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
        isLoading: false,
        error: null
      };
    case 'SET_SELECTED_TASK':
      return {
        ...state,
        selectedTaskId: action.payload
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false
      };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);
  const { token } = useUser();

  const fetchTasks = async () => {
    if (!token) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        dispatch({ type: 'SET_TASKS', payload: data.data.items || [] });
      } else {
        const errorData = await response.json();
        dispatch({ type: 'SET_ERROR', payload: errorData.message || 'Failed to fetch tasks' });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Network error' });
    }
  };

  const createTask = async (taskData) => {
    if (!token) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });

      if (response.ok) {
        const data = await response.json();
        dispatch({ type: 'ADD_TASK', payload: data.data });
        return { success: true, data: data.data };
      } else {
        const errorData = await response.json();
        dispatch({ type: 'SET_ERROR', payload: errorData.message || 'Failed to create task' });
        return { success: false, error: errorData.message || 'Failed to create task' };
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Network error' });
      return { success: false, error: error.message || 'Network error' };
    }
  };

  const updateTask = async (taskId, taskData) => {
    if (!token) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });

      if (response.ok) {
        const data = await response.json();
        dispatch({ type: 'UPDATE_TASK', payload: data.data });
        return { success: true, data: data.data };
      } else {
        const errorData = await response.json();
        dispatch({ type: 'SET_ERROR', payload: errorData.message || 'Failed to update task' });
        return { success: false, error: errorData.message || 'Failed to update task' };
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Network error' });
      return { success: false, error: error.message || 'Network error' };
    }
  };

  const deleteTask = async (taskId) => {
    if (!token) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${taskId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        dispatch({ type: 'DELETE_TASK', payload: taskId });
        return { success: true };
      } else {
        const errorData = await response.json();
        dispatch({ type: 'SET_ERROR', payload: errorData.message || 'Failed to delete task' });
        return { success: false, error: errorData.message || 'Failed to delete task' };
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Network error' });
      return { success: false, error: error.message || 'Network error' };
    }
  };

  const toggleTaskCompletion = async (taskId) => {
    if (!token) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${taskId}/complete`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        dispatch({ type: 'UPDATE_TASK', payload: data.data });
        return { success: true, data: data.data };
      } else {
        const errorData = await response.json();
        dispatch({ type: 'SET_ERROR', payload: errorData.message || 'Failed to toggle task completion' });
        return { success: false, error: errorData.message || 'Failed to toggle task completion' };
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Network error' });
      return { success: false, error: error.message || 'Network error' };
    }
  };

  const setSelectedTask = (taskId) => {
    dispatch({ type: 'SET_SELECTED_TASK', payload: taskId });
  };

  const value = {
    ...state,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    setSelectedTask
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};