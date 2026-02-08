// frontend/src/components/header.jsx
import React from 'react';
import Navigation from './navigation';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Todo App</h1>
            <p className="text-blue-100 text-sm">Secure task management for everyone</p>
          </div>
          <div className="hidden md:block">
            <Navigation />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;