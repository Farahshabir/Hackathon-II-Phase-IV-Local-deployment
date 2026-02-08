// frontend/src/app/page.jsx
'use client';

import React from 'react';
import { useUser } from '../contexts/user-context'; // Updated to useUser from user-context

const HomePage = () => {
  const { isAuthenticated } = useUser(); // Updated hook name

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block">Secure Task</span>
                  <span className="block text-indigo-600">Management</span>
                </h1>
                <p className="mt-3 text-base text-gray-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Organize your life with our secure, multi-user todo application.
                  Built with privacy and ease-of-use in mind.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4">
                  {!isAuthenticated && (
                    <a
                      href="/register"
                      className="flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition duration-200 ease-in-out"
                    >
                      Get started
                    </a>
                  )}
                  {isAuthenticated && (
                    <a
                      href="/dashboard"
                      className="flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition duration-200 ease-in-out"
                    >
                      Go to Dashboard
                    </a>
                  )}
                  {!isAuthenticated && (
                    <a
                      href="/login"
                      className="flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-indigo-700 bg-indigo-100 hover:bg-indigo-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition duration-200 ease-in-out"
                    >
                      Sign In
                    </a>
                  )}
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <div className="h-full w-full flex items-center justify-center p-12">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 max-w-md w-full border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-800 text-lg">Today's Tasks</h3>
                <span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full font-medium">3 left</span>
              </div>
              <ul className="space-y-4">
                <li className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center h-5">
                    <input 
                      type="checkbox" 
                      className="focus:ring-indigo-500 h-5 w-5 text-indigo-600 border-gray-300 rounded" 
                    />
                  </div>
                  <div className="ml-4 flex-1">
                    <span className="font-medium text-gray-700">Project proposal</span>
                    <p className="text-xs text-gray-500 mt-1">Due today • 2:00 PM</p>
                  </div>
                </li>
                <li className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center h-5">
                    <input 
                      type="checkbox" 
                      className="focus:ring-indigo-500 h-5 w-5 text-indigo-600 border-gray-300 rounded" 
                    />
                  </div>
                  <div className="ml-4 flex-1">
                    <span className="font-medium text-gray-700">Team meeting</span>
                    <p className="text-xs text-gray-500 mt-1">Due today • 3:30 PM</p>
                  </div>
                </li>
                <li className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center h-5">
                    <input 
                      type="checkbox" 
                      className="focus:ring-indigo-500 h-5 w-5 text-indigo-600 border-gray-300 rounded" 
                    />
                  </div>
                  <div className="ml-4 flex-1">
                    <span className="font-medium text-gray-700">Client call</span>
                    <p className="text-xs text-gray-500 mt-1">Due tomorrow • 10:00 AM</p>
                  </div>
                </li>
              </ul>
              <div className="mt-6 pt-4 border-t border-gray-200">
                <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-lg text-base font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg">
                  Add New Task
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-16">
            <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              A better way to stay productive
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 lg:mx-auto">
              Everything you need to organize your tasks and boost productivity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-gradient-to-b from-white to-gray-50 p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-indigo-100 text-indigo-600 mb-6">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Secure by Design</h3>
              <p className="text-gray-600">
                Your data is protected with industry-standard encryption and authentication.
              </p>
            </div>

            <div className="bg-gradient-to-b from-white to-gray-50 p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-indigo-100 text-indigo-600 mb-6">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Easy Organization</h3>
              <p className="text-gray-600">
                Manage your tasks efficiently with our intuitive interface.
              </p>
            </div>

            <div className="bg-gradient-to-b from-white to-gray-50 p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center justify-center h-14 w-14 rounded-full bg-indigo-100 text-indigo-600 mb-6">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4 4 0 003 15z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Always Available</h3>
              <p className="text-gray-600">
                Access your tasks from anywhere with our cloud-based platform.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Testimonials Section */}
      <div className="py-16 bg-gradient-to-r from-indigo-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Trusted by thousands of users
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
              Join our community of productive individuals and teams
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 italic">
                  "This app has transformed how I manage my daily tasks. The security features give me peace of mind."
                </p>
                <div className="mt-4 flex items-center">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-10 h-10" />
                  <div className="ml-3">
                    <p className="text-gray-900 font-medium">Alex Johnson</p>
                    <p className="text-gray-500 text-sm">Product Manager</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;