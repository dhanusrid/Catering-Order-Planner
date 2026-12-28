import React from 'react';

const LoadingSpinner = ({ label = 'Loading...', fullScreen = false }) => {
  const content = (
    <div role="status" aria-live="polite" className="flex flex-col items-center justify-center gap-3 py-12">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-cream-300 border-t-forest-700" />
      {label && <p className="text-sm font-medium text-gray-500">{label}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream-100">
        {content}
      </div>
    );
  }

  return content;
};

export default LoadingSpinner;
