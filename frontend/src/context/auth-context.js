// frontend/src/context/auth-context.js
import React, { createContext, useContext, useReducer } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        isLoading: true,
      };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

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
            type: 'LOGIN_SUCCESS',
            payload: {
              user: decodedToken,
              token: token,
            },
          });
        } else {
          // Token is expired, remove it
          localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
          dispatch({ type: 'LOGIN_FAILURE' });
        }
      } catch (error) {
        console.error('Error decoding token:', error);
        localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
        dispatch({ type: 'LOGIN_FAILURE' });
      }
    } else {
      dispatch({ type: 'LOGIN_FAILURE' });
    }
  }, []);

  const login = async (credentials) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();
      
      if (response.ok) {
        const { token } = data;
        localStorage.setItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY, token);
        
        // Decode token to get user info
        const decodedToken = jwtDecode(token);
        
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: {
            user: decodedToken,
            token: token,
          },
        });
        
        return { success: true, data };
      } else {
        dispatch({ type: 'LOGIN_FAILURE' });
        return { success: false, error: data.message || 'Login failed' };
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      return { success: false, error: error.message || 'Network error' };
    }
  };

  const logout = () => {
    localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
    dispatch({ type: 'LOGOUT' });
  };

  const register = async (userData) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();
      
      if (response.ok) {
        const { token } = data;
        localStorage.setItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY, token);
        
        // Decode token to get user info
        const decodedToken = jwtDecode(token);
        
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: {
            user: decodedToken,
            token: token,
          },
        });
        
        return { success: true, data };
      } else {
        dispatch({ type: 'LOGIN_FAILURE' });
        return { success: false, error: data.message || 'Registration failed' };
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      return { success: false, error: error.message || 'Network error' };
    }
  };

  const value = {
    ...state,
    login,
    logout,
    register,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};