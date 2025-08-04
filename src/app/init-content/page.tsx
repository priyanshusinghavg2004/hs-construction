'use client';

import { useState } from 'react';
import { initializeContent } from '@/lib/initContent';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

export default function InitContentPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleInitialize = async () => {
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const result = await initializeContent();
      if (result) {
        setSuccess(true);
      } else {
        setError('Failed to initialize content');
      }
    } catch (err) {
      setError('Error initializing content');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Initialize Website Content</h1>
        <p className="text-gray-600 mb-6">
          This will set up the default content for the website in Firebase. 
          You can then edit this content through the admin panel.
        </p>

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              <span className="text-green-800">Content initialized successfully!</span>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
              <span className="text-red-800">{error}</span>
            </div>
          </div>
        )}

        <button
          onClick={handleInitialize}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <CheckCircle className="h-5 w-5" />
          )}
          <span>{loading ? 'Initializing...' : 'Initialize Content'}</span>
        </button>

        <div className="mt-6 text-sm text-gray-500">
          <p>After initialization, you can:</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Login to admin panel at <code className="bg-gray-100 px-1 rounded">/login</code></li>
            <li>Go to Content Management</li>
            <li>Edit website content as needed</li>
          </ul>
        </div>
      </div>
    </div>
  );
} 