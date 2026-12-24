import React from 'react';

const Input = ({
  label,
  error,
  icon: Icon,
  className = '',
  id,
  required = false,
  ...props
}) => {
  const inputId = id || props.name;
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="ml-1 text-accent-500">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
            <Icon className="h-4 w-4" />
          </div>
        )}
        <input
          id={inputId}
          className={`w-full rounded-xl border bg-white py-2.5 text-sm text-gray-900 placeholder-gray-400 transition focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/15 ${
            Icon ? 'pl-10 pr-4' : 'px-4'
          } ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : 'border-cream-300'} ${className}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
};

export default Input;
