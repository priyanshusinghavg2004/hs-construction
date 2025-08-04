'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('🚀 Form submitted:', { email, password });
    
    // Simple authentication
    if (email === 'admin@hsconstruction.com' && password === 'admin123') {
      console.log('✅ Login successful!');
      localStorage.setItem('adminUser', JSON.stringify({
        id: 'admin',
        email: email,
        name: 'Admin User',
        role: 'admin'
      }));
      localStorage.setItem('isAdminLoggedIn', 'true');
      console.log('💾 User data stored in localStorage');
      console.log('🔄 Attempting redirect to /admin...');
      
      // Force redirect with window.location as fallback
      console.log('🔄 Using window.location for redirect');
      window.location.href = '/admin';
    } else {
      alert('Invalid credentials! Use admin@hsconstruction.com / admin123');
    }
  };

  return (
    <div className="min-h-screen bg-blue-900 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg w-96">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Admin Login</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="admin@hsconstruction.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="admin123"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
          >
            Sign In
          </button>
        </form>
        
        <div className="mt-4 p-3 bg-gray-50 rounded-md">
          <p className="text-sm text-gray-600">
            <strong>Demo:</strong> admin@hsconstruction.com / admin123
          </p>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 rounded-md">
          <p className="text-sm text-blue-600 mb-2">
            <strong>Debug:</strong> Test manual redirect
          </p>
          <button
            onClick={() => {
              localStorage.setItem('adminUser', JSON.stringify({
                id: 'admin',
                email: 'admin@hsconstruction.com',
                name: 'Admin User',
                role: 'admin'
              }));
              localStorage.setItem('isAdminLoggedIn', 'true');
              console.log('🔧 Manual redirect test - setting auth and redirecting');
              setTimeout(() => {
                window.location.href = '/admin';
              }, 100);
            }}
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
          >
            Manual Redirect Test
          </button>
        </div>
      </div>
    </div>
  );
} 