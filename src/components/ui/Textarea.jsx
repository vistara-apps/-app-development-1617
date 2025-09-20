import React from 'react';

function Textarea({ 
  label, 
  error, 
  className = '', 
  ...props 
}) {
  const baseClasses = 'w-full px-3 py-2 border rounded-md text-text bg-surface placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200 resize-vertical';
  
  const errorClasses = error ? 'border-red-500' : 'border-gray-300';
  const classes = `${baseClasses} ${errorClasses} ${className}`;

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-text">
          {label}
        </label>
      )}
      <textarea className={classes} {...props} />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}

export default Textarea;