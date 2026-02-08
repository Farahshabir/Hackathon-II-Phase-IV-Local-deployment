// frontend/src/contexts/user-context.js
import React, { createContext, useContext, useReducer } from 'react';
import { jwtDecode } from 'jwt-decode';

const UserContext = createContext();

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  error: null
};

const userReducer = (state, action) => {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: !!action.payload.user,
        isLoading: false,
        error: null
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false
      };
    default:
      return state;
  }
};

export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState);

  // Check if user is already logged in on initial load
  React.useEffect(() => {
    const token = localStorage.getItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        // Check if token is expired
        if (decodedToken.exp * 1000 > Date.now()) {
          // Token is valid, set user info
          dispatch({
            type: 'SET_USER',
            payload: {
              user: decodedToken,
              token: token,
            },
          });
        } else {
          // Token is expired, remove it
          localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
          dispatch({ type: 'LOGOUT' });
        }
      } catch (error) {
        console.error('Error decoding token:', error);
        localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
        dispatch({ type: 'LOGOUT' });
      }
    } else {
      dispatch({ type: 'LOGOUT' });
    }
  }, []);

  const login = async (credentials) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();
      
      if (response.ok) {
        const { data: tokenData } = data;
        const token = tokenData.token;
        localStorage.setItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY, token);
        
        // Decode token to get user info
        const decodedToken = jwtDecode(token);
        
        dispatch({
          type: 'SET_USER',
          payload: {
            user: decodedToken,
            token: token,
          },
        });
        
        return { success: true, data };
      } else {
        dispatch({ type: 'SET_ERROR', payload: data.message || 'Login failed' });
        return { success: false, error: data.message || 'Login failed' };
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Network error' });
      return { success: false, error: error.message || 'Network error' };
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const logout = () => {
    localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
    dispatch({ type: 'LOGOUT' });
  };

  const register = async (userData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();
      
      if (response.ok) {
        const { data: tokenData } = data;
        const token = tokenData.token;
        localStorage.setItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY, token);
        
        // Decode token to get user info
        const decodedToken = jwtDecode(token);
        
        dispatch({
          type: 'SET_USER',
          payload: {
            user: decodedToken,
            token: token,
          },
        });
        
        return { success: true, data };
      } else {
        dispatch({ type: 'SET_ERROR', payload: data.message || 'Registration failed' });
        return { success: false, error: data.message || 'Registration failed' };
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Network error' });
      return { success: false, error: error.message || 'Network error' };
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const value = {
    ...state,
    login,
    logout,
    register,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};