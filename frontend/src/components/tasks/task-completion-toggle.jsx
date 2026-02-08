// frontend/src/components/tasks/task-completion-toggle.jsx
import React, { useState } from 'react';
import { tasksAPI } from '@/lib/api-client';

const TaskCompletionToggle = ({ task, onTaskUpdated }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleToggle = async () => {
    if (isLoading) return;

    setIsLoading(true);
    setError('');

    try {
      const response = await tasksAPI.update(task.id, {
        ...task,
        completed: !task.completed
      });
      
      onTaskUpdated(response.data);
    } catch (err) {
      setError('Failed to update task status');
      setTimeout(() => setError(''), 3000); // Clear error after 3 seconds
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center">
      <button
        onClick={handleToggle}
        disabled={isLoading}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
          task.completed ? 'bg-green-600' : 'bg-gray-300'
        } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            task.completed ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
      
      <span className="ml-2 text-sm font-medium text-gray-700">
        {task.completed ? 'Completed' : 'Pending'}
      </span>
      
      {error && (
        <span className="ml-2 text-sm text-red-600">{error}</span>
      )}
    </div>
  );
};

export default TaskCompletionToggle;