// frontend/src/hooks/use-auth.js
import { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is already logged in on initial load
  useEffect(() => {
    const storedToken = localStorage.getItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
    if (storedToken) {
      try {
        const decodedToken = jwtDecode(storedToken);
        // Check if token is expired
        if (decodedToken.exp * 1000 > Date.now()) {
          // Token is valid, set user info
          setUser(decodedToken);
          setToken(storedToken);
          setIsAuthenticated(true);
        } else {
          // Token is expired, remove it
          localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
        }
      } catch (error) {
        console.error('Error decoding token:', error);
        localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials) => {
    setIsLoading(true);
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
        const newToken = tokenData.token;
        localStorage.setItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY, newToken);
        
        // Decode token to get user info
        const decodedToken = jwtDecode(newToken);
        
        setUser(decodedToken);
        setToken(newToken);
        setIsAuthenticated(true);
        
        return { success: true, data };
      } else {
        return { success: false, error: data.message || 'Login failed' };
      }
    } catch (error) {
      return { success: false, error: error.message || 'Network error' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
  };

  const register = async (userData) => {
    setIsLoading(true);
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
        const newToken = tokenData.token;
        localStorage.setItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY, newToken);
        
        // Decode token to get user info
        const decodedToken = jwtDecode(newToken);
        
        setUser(decodedToken);
        setToken(newToken);
        setIsAuthenticated(true);
        
        return { success: true, data };
      } else {
        return { success: false, error: data.message || 'Registration failed' };
      }
    } catch (error) {
      return { success: false, error: error.message || 'Network error' };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    login,
    logout,
    register
  };
};