import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import { Camera, Eye, Users, Zap } from 'lucide-react';

function AuthPage() {
  const { actions } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    actions.login(formData);
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const features = [
    {
      icon: Camera,
      title: 'One-Click Capture',
      description: 'Capture screenshots and recordings instantly with our browser extension'
    },
    {
      icon: Eye,
      title: 'Smart Annotations',
      description: 'Add contextual feedback with drawings, highlights, and comments'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Share visual boards and collaborate with your team in real-time'
    },
    {
      icon: Zap,
      title: 'Auto-Organization',
      description: 'Intelligent tagging and organization based on content analysis'
    }
  ];

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Left side - Features */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary text-white p-12 flex-col justify-center">
        <div className="max-w-md">
          <div className="flex items-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <Camera className="w-6 h-6 text-primary" />
            </div>
            <span className="text-2xl font-bold">PixelCanvas</span>
          </div>
          
          <h1 className="text-4xl font-bold mb-6">
            Collaborate on visual feedback, instantly.
          </h1>
          
          <p className="text-lg mb-8 text-blue-100">
            Streamline your design workflow with powerful visual collaboration tools.
          </p>
          
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-blue-200" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-blue-100 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Auth form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center space-x-2 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-text">PixelCanvas</span>
          </div>

          <Card className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-text mb-2">
                {isLogin ? 'Welcome back' : 'Create account'}
              </h2>
              <p className="text-muted">
                {isLogin 
                  ? 'Sign in to your account to continue' 
                  : 'Start collaborating on visual feedback today'
                }
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <Input
                  variant="withLabel"
                  label="Full Name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              )}
              
              <Input
                variant="withLabel"
                label="Email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              
              <Input
                variant="withLabel"
                label="Password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />

              <Button type="submit" className="w-full">
                {isLogin ? 'Sign In' : 'Create Account'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary hover:underline text-sm"
              >
                {isLogin 
                  ? "Don't have an account? Sign up" 
                  : "Already have an account? Sign in"
                }
              </button>
            </div>

            {/* Demo login */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => actions.login({ 
                  name: 'Demo User', 
                  email: 'demo@pixelcanvas.com' 
                })}
              >
                Try Demo
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;