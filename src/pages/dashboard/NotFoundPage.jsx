import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';

const NotFoundPage = () => {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="font-serif text-7xl font-bold text-accent-500">404</span>
      <h1 className="mt-3 font-serif text-3xl font-bold text-forest-900">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-gray-600">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="mt-6">
        <Button variant="primary">Return Home</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
