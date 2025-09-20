import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Button from './ui/Button';
import { 
  Camera, 
  FolderOpen, 
  Settings, 
  LogOut, 
  Crown,
  Plus,
  User
} from 'lucide-react';

function AppShell({ children }) {
  const { state, actions } = useApp();
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: FolderOpen },
    { name: 'Capture', href: '#', icon: Camera, action: 'capture' },
  ];

  const handleCapture = () => {
    // Simulate browser extension capture
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;
    
    // Create a mock screenshot with gradient
    const gradient = ctx.createLinearGradient(0, 0, 800, 600);
    gradient.addColorStop(0, '#6366f1');
    gradient.addColorStop(1, '#8b5cf6');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);
    
    // Add some mock content
    ctx.fillStyle = 'white';
    ctx.font = '24px Arial';
    ctx.fillText('Mock Website Screenshot', 250, 300);
    ctx.font = '16px Arial';
    ctx.fillText('Captured on ' + new Date().toLocaleString(), 280, 330);
    
    const imageUrl = canvas.toDataURL('image/png');
    
    const visual = actions.addVisual({
      projectId: state.currentProject?.projectId || null,
      imageUrl,
      captureType: 'screenshot',
      tags: ['mock-capture', 'website']
    });
    
    actions.setCurrentVisual(visual);
    window.location.href = `/visual/${visual.visualId}`;
  };

  const handleNavAction = (action) => {
    if (action === 'capture') {
      handleCapture();
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Camera className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-text">PixelCanvas</span>
              </Link>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                
                if (item.action) {
                  return (
                    <button
                      key={item.name}
                      onClick={() => handleNavAction(item.action)}
                      className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-muted hover:text-primary transition-colors duration-200"
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </button>
                  );
                }
                
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-primary border-b-2 border-primary'
                        : 'text-muted hover:text-primary'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              {state.user?.subscriptionTier === 'free' && (
                <Link to="/subscription">
                  <Button variant="ghost" size="sm" className="text-accent">
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade
                  </Button>
                </Link>
              )}
              
              <div className="flex items-center space-x-2 text-sm text-muted">
                <User className="w-4 h-4" />
                <span>{state.user?.name}</span>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={actions.logout}
                className="text-muted hover:text-text"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}

export default AppShell;