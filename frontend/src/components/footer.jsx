// frontend/src/components/footer.jsx
import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Todo App</h3>
            <p className="text-gray-300 text-sm">
              A secure, multi-user task management application built with modern web technologies.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white text-sm">Home</a></li>
              <li><a href="/tasks" className="text-gray-300 hover:text-white text-sm">My Tasks</a></li>
              <li><a href="/dashboard" className="text-gray-300 hover:text-white text-sm">Dashboard</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-white text-sm">About</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <p className="text-gray-300 text-sm">
              Have questions or feedback?<br />
              <a href="mailto:support@todoapp.example" className="text-blue-300 hover:text-blue-200">
                support@todoapp.example
              </a>
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Todo App. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;