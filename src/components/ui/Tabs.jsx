import React, { useState } from 'react';

function Tabs({ children, defaultValue, onValueChange, className = '' }) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  const handleTabChange = (value) => {
    setActiveTab(value);
    onValueChange?.(value);
  };

  return (
    <div className={className}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, onTabChange: handleTabChange })
      )}
    </div>
  );
}

function TabsList({ children, activeTab, onTabChange, className = '' }) {
  return (
    <div className={`flex space-x-1 bg-gray-100 p-1 rounded-lg ${className}`}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, onTabChange })
      )}
    </div>
  );
}

function TabsTrigger({ children, value, activeTab, onTabChange, className = '' }) {
  const isActive = activeTab === value;
  const classes = `px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-200 ${
    isActive
      ? 'bg-surface text-primary shadow-sm'
      : 'text-muted hover:text-text'
  } ${className}`;

  return (
    <button
      className={classes}
      onClick={() => onTabChange(value)}
    >
      {children}
    </button>
  );
}

function TabsContent({ children, value, activeTab, className = '' }) {
  if (activeTab !== value) return null;
  
  return (
    <div className={`mt-4 animate-fade-in ${className}`}>
      {children}
    </div>
  );
}

Tabs.List = TabsList;
Tabs.Trigger = TabsTrigger;
Tabs.Content = TabsContent;

export default Tabs;