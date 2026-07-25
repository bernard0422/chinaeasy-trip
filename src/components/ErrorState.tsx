import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorStateProps {
  message: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message }) => {
  return (
    <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
      <div className="flex items-start gap-4">
        <div className="bg-red-100 p-2 rounded-lg flex-shrink-0">
          <AlertCircle className="w-6 h-6 text-red-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-red-900 mb-1">Something went wrong</h3>
          <p className="text-sm text-red-700">{message}</p>
          <p className="text-sm text-red-600 mt-2">Please try again or contact support if the problem persists.</p>
        </div>
      </div>
    </div>
  );
};
