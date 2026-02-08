// frontend/src/components/tasks/task-item.jsx
import React, { useState } from 'react';
import { tasksAPI } from '@/lib/api-client';

const TaskItem = ({ task, onTaskUpdated, onTaskDeleted }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description || '',
    due_date: task.due_date || '',
    completed: task.completed
  });
  const [error, setError] = useState('');

  const handleToggleComplete = async () => {
    try {
      const response = await tasksAPI.update(task.id, {
        ...task,
        completed: !task.completed
      });
      onTaskUpdated(response.data);
    } catch (err) {
      setError('Failed to update task status');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await tasksAPI.delete(task.id);
        onTaskDeleted(task.id);
      } catch (err) {
        setError('Failed to delete task');
      }
    }
  };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();

    try {
      const response = await tasksAPI.update(task.id, editData);
      onTaskUpdated(response.data);
      setIsEditing(false);
    } catch (err) {
      setError('Failed to update task');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Determine task priority based on due date
  const getTaskPriority = () => {
    if (!task.due_date) return 'normal';
    
    const dueDate = new Date(task.due_date);
    const now = new Date();
    const diffTime = dueDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'overdue';
    if (diffDays === 0) return 'today';
    if (diffDays <= 2) return 'urgent';
    return 'normal';
  };

  const priority = getTaskPriority();
  
  const priorityColors = {
    overdue: 'border-red-500 bg-red-50',
    today: 'border-orange-500 bg-orange-50',
    urgent: 'border-yellow-500 bg-yellow-50',
    normal: 'border-blue-500 bg-blue-50'
  };

  return (
    <div
      className={`bg-white shadow rounded-lg p-5 border-l-4 ${priorityColors[priority]} transition-all duration-200 hover:shadow-md`}
      role="article"
      aria-labelledby={`task-title-${task.id}`}
    >
      {error && (
        <div
          className="mb-3 p-2 bg-red-100 text-red-700 rounded-md text-sm"
          role="alert"
          aria-live="polite"
        >
          {error}
        </div>
      )}

      {isEditing ? (
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div>
            <label htmlFor={`edit-title-${task.id}`} className="sr-only">Task Title</label>
            <input
              type="text"
              id={`edit-title-${task.id}`}
              name="title"
              value={editData.title}
              onChange={handleEditChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              required
              aria-label="Edit task title"
            />
          </div>

          <div>
            <label htmlFor={`edit-desc-${task.id}`} className="sr-only">Task Description</label>
            <textarea
              id={`edit-desc-${task.id}`}
              name="description"
              value={editData.description}
              onChange={handleEditChange}
              rows="2"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              aria-label="Edit task description"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id={`edit-completed-${task.id}`}
                name="completed"
                checked={editData.completed}
                onChange={handleEditChange}
                className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                aria-label="Mark task as completed"
              />
              <label htmlFor={`edit-completed-${task.id}`} className="ml-2 text-sm text-gray-700">
                Completed
              </label>
            </div>

            <div>
              <label htmlFor={`edit-due-date-${task.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="datetime-local"
                id={`edit-due-date-${task.id}`}
                name="due_date"
                value={editData.due_date.replace('T', 'T').substring(0, 16)}
                onChange={handleEditChange}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-indigo-500 focus:border-indigo-500"
                aria-label="Set due date"
              />
            </div>
          </div>

          <div className="flex space-x-2 pt-2">
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              aria-label="Save task changes"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
              aria-label="Cancel editing"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div>
          <div className="flex justify-between items-start">
            <div className="flex items-start">
              <input
                type="checkbox"
                id={`toggle-${task.id}`}
                checked={task.completed}
                onChange={handleToggleComplete}
                className="mt-1 h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500"
                aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
              />
              <div className="ml-3">
                <h3
                  id={`task-title-${task.id}`}
                  className={`text-lg font-semibold ${
                    task.completed ? 'line-through text-gray-500' : 'text-gray-900'
                  }`}
                >
                  {task.title}
                </h3>
                {task.description && (
                  <p className="text-gray-600 mt-1">{task.description}</p>
                )}
                
                {task.due_date && (
                  <span className={`inline-block mt-2 px-2 py-1 text-xs font-medium rounded-full ${
                    priority === 'overdue' ? 'bg-red-100 text-red-800' :
                    priority === 'today' ? 'bg-orange-100 text-orange-800' :
                    priority === 'urgent' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {priority === 'overdue' ? 'Overdue' : 
                     priority === 'today' ? 'Due Today' : 
                     priority === 'urgent' ? 'Due Soon' : 'Upcoming'}
                  </span>
                )}
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setIsEditing(true)}
                className="text-indigo-600 hover:text-indigo-900 text-sm font-medium transition-colors"
                aria-label="Edit task"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="text-red-600 hover:text-red-900 text-sm font-medium transition-colors"
                aria-label="Delete task"
              >
                Delete
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-4 text-sm text-gray-500">
            {task.due_date && (
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                Due: {formatDate(task.due_date)}
              </span>
            )}
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Created: {formatDate(task.created_at)}
            </span>
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
              Updated: {formatDate(task.updated_at)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;