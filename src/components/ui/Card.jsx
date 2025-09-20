import React from 'react';

function Card({ children, variant = 'default', className = '', ...props }) {
  const baseClasses = 'bg-surface rounded-lg border border-gray-200';
  const variants = {
    default: 'shadow-sm',
    elevated: 'shadow-card',
  };
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}

export default Card;