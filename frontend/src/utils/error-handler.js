// frontend/src/utils/error-handler.js

/**
 * Format error response for display
 * @param {Object} error - Error object from API response
 * @returns {Object} - Formatted error object with message and details
 */
export const formatError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;
    
    return {
      status,
      message: data?.message || `Server error (${status})`,
      details: data?.details || null
    };
  } else if (error.request) {
    // Request was made but no response received
    return {
      status: null,
      message: 'Network error - please check your connection',
      details: null
    };
  } else {
    // Something else happened
    return {
      status: null,
      message: error.message || 'An unexpected error occurred',
      details: null
    };
  }
};

/**
 * Log error with additional context
 * @param {string} context - Context where error occurred
 * @param {Object} error - Error object
 */
export const logError = (context, error) => {
  console.error(`[${context}] Error:`, error);
  
  // In production, you might send this to an error tracking service
  if (process.env.NODE_ENV === 'production') {
    // Send error to error tracking service (e.g., Sentry, Bugsnag)
    // Example: Sentry.captureException(error, { contexts: { context } });
  }
};

/**
 * Handle API error response
 * @param {Object} error - Error object from API call
 * @param {Function} setError - Setter function for error state
 * @param {Function} setLoading - Setter function for loading state
 */
export const handleApiError = (error, setError, setLoading = null) => {
  const formattedError = formatError(error);
  
  if (setError) {
    setError(formattedError.message);
  }
  
  if (setLoading) {
    setLoading(false);
  }
  
  logError('API Call', error);
  
  return formattedError;
};

/**
 * Check if error is due to authentication
 * @param {Object} error - Error object
 * @returns {boolean} - True if error is authentication-related
 */
export const isAuthError = (error) => {
  if (error.response) {
    return error.response.status === 401;
  }
  return false;
};

/**
 * Check if error is due to authorization
 * @param {Object} error - Error object
 * @returns {boolean} - True if error is authorization-related
 */
export const isAuthzError = (error) => {
  if (error.response) {
    return error.response.status === 403;
  }
  return false;
};