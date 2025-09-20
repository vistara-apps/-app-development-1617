import React from 'react';

function Input({ 
  label, 
  error, 
  className = '', 
  variant = 'default',
  ...props 
}) {
  const baseClasses = 'w-full px-3 py-2 border rounded-md text-text bg-surface placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200';
  
  const errorClasses = error ? 'border-red-500' : 'border-gray-300';
  const classes = `${baseClasses} ${errorClasses} ${className}`;

  if (variant === 'withLabel') {
    return (
      <div className="space-y-1">
        {label && (
          <label className="block text-sm font-medium text-text">
            {label}
          </label>
        )}
        <input className={classes} {...props} />
        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}
      </div>
    );
  }

  return <input className={classes} {...props} />;
}

export default Input;