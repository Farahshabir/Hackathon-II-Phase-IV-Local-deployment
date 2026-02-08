// frontend/src/app/error.jsx
'use client';

import React from 'react';

const GlobalError = ({ error, reset }) => {
  React.useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold text-center text-red-600 mb-4">Something went wrong!</h2>
          
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-700 text-sm font-mono break-all">
              {error.message || 'An unexpected error occurred'}
            </p>
          </div>
          
          <div className="flex flex-col items-center">
            <button
              onClick={() => reset()}
              className="w-full py-2 px-4 rounded-md text-white font-medium bg-blue-600 hover:bg-blue-700"
            >
              Try Again
            </button>
            
            <button
              onClick={() => {
                // Redirect to home page
                window.location.href = '/';
              }}
              className="mt-3 w-full py-2 px-4 rounded-md text-gray-700 font-medium bg-gray-200 hover:bg-gray-300"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalError;