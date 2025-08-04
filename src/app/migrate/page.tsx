'use client';

import { useState } from 'react';
import { migrateDataToFirebase } from '@/lib/migrateToFirebase';

const MigratePage = () => {
  const [isMigrating, setIsMigrating] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleMigration = async () => {
    setIsMigrating(true);
    setResult(null);

    try {
      const migrationResult = await migrateDataToFirebase();
      
      if (migrationResult.success) {
        setResult({
          success: true,
          message: '✅ Data migration completed successfully! Your data has been transferred to Firebase.'
        });
      } else {
        setResult({
          success: false,
          message: `❌ Migration failed: ${migrationResult.error}`
        });
      }
    } catch (error) {
      setResult({
        success: false,
        message: `❌ Migration error: ${error}`
      });
    } finally {
      setIsMigrating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Firebase Migration
          </h1>
          <p className="text-gray-600">
            Transfer your data from SQLite to Firebase
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Before Migration:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Make sure Firebase project is set up</li>
              <li>• Environment variables are configured</li>
              <li>• Firestore database is created</li>
              <li>• Authentication is enabled</li>
            </ul>
          </div>

          <button
            onClick={handleMigration}
            disabled={isMigrating}
            className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
              isMigrating
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isMigrating ? 'Migrating...' : 'Start Migration'}
          </button>

          {result && (
            <div className={`p-4 rounded-lg ${
              result.success 
                ? 'bg-green-50 border border-green-200 text-green-800'
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}>
              <p className="text-sm">{result.message}</p>
            </div>
          )}

          <div className="text-center">
            <a
                              href="/login"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Go to Admin Login →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MigratePage; 