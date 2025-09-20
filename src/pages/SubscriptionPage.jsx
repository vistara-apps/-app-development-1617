import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { 
  ArrowLeft, 
  Check, 
  X,
  Crown,
  Zap,
  Users,
  Shield
} from 'lucide-react';

function SubscriptionPage() {
  const { state } = useApp();
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const plans = [
    {
      id: 'free',
      name: 'Free',
      description: 'Perfect for individuals getting started',
      price: { monthly: 0, annual: 0 },
      features: [
        '3 projects',
        '50 visuals per month',
        'Basic annotations',
        'Community support',
      ],
      limitations: [
        'No team collaboration',
        'Limited storage (100MB)',
        'Basic export options',
      ],
      buttonText: 'Current Plan',
      popular: false,
    },
    {
      id: 'pro',
      name: 'Pro',
      description: 'For professionals and small teams',
      price: { monthly: 10, annual: 96 },
      features: [
        'Unlimited projects',
        'Unlimited visuals',
        'Advanced annotations',
        'Team collaboration (up to 3 members)',
        'Priority support',
        '10GB storage',
        'Advanced export options',
        'Custom tags and organization',
      ],
      limitations: [],
      buttonText: 'Upgrade to Pro',
      popular: true,
    },
    {
      id: 'team',
      name: 'Team',
      description: 'For growing teams and organizations',
      price: { monthly: 25, annual: 240 },
      features: [
        'Everything in Pro',
        'Up to 10 team members',
        'Advanced team management',
        'SSO integration',
        'API access',
        'Custom branding',
        '100GB storage',
        'Priority support',
        'Advanced analytics',
      ],
      limitations: [],
      buttonText: 'Upgrade to Team',
      popular: false,
    },
  ];

  const handleSubscribe = (planId) => {
    // In a real app, this would integrate with payment processing
    console.log(`Subscribing to ${planId} plan`);
    alert(`Subscription to ${planId} plan would be processed here with payment integration.`);
  };

  const savings = (monthly, annual) => {
    if (annual === 0) return 0;
    return Math.round(((monthly * 12 - annual) / (monthly * 12)) * 100);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link to="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-text">Choose Your Plan</h1>
          <p className="text-muted">Select the perfect plan for your visual feedback needs</p>
        </div>
      </div>

      {/* Current Plan Status */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Crown className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-text">Current Plan: {state.user?.subscriptionTier || 'Free'}</h3>
            <p className="text-muted text-sm">
              {state.user?.subscriptionTier === 'free' 
                ? 'Upgrade to unlock more features and collaboration tools'
                : 'Thanks for being a valued subscriber!'
              }
            </p>
          </div>
        </div>
      </Card>

      {/* Billing Period Toggle */}
      <div className="flex justify-center">
        <div className="flex items-center bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setBillingPeriod('monthly')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              billingPeriod === 'monthly'
                ? 'bg-surface text-primary shadow-sm'
                : 'text-muted hover:text-text'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod('annual')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              billingPeriod === 'annual'
                ? 'bg-surface text-primary shadow-sm'
                : 'text-muted hover:text-text'
            }`}
          >
            Annual
            <span className="ml-1 text-xs bg-accent text-white px-1.5 py-0.5 rounded">
              Save up to 20%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card 
            key={plan.id}
            className={`relative p-6 ${
              plan.popular 
                ? 'ring-2 ring-primary shadow-lg' 
                : 'shadow-sm'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white text-xs px-3 py-1 rounded-full">
                  Most Popular
                </span>
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-text mb-2">{plan.name}</h3>
              <p className="text-muted text-sm mb-4">{plan.description}</p>
              
              <div className="mb-4">
                <span className="text-4xl font-bold text-text">
                  ${plan.price[billingPeriod]}
                </span>
                {plan.price[billingPeriod] > 0 && (
                  <span className="text-muted">
                    /{billingPeriod === 'monthly' ? 'month' : 'year'}
                  </span>
                )}
              </div>
              
              {billingPeriod === 'annual' && plan.price.annual > 0 && (
                <p className="text-sm text-accent">
                  Save {savings(plan.price.monthly, plan.price.annual)}% with annual billing
                </p>
              )}
            </div>

            <div className="space-y-3 mb-6">
              {plan.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" />
                  <span className="text-sm text-text">{feature}</span>
                </div>
              ))}
              
              {plan.limitations.map((limitation, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <X className="w-4 h-4 text-muted flex-shrink-0" />
                  <span className="text-sm text-muted">{limitation}</span>
                </div>
              ))}
            </div>

            <Button
              className="w-full"
              variant={plan.id === state.user?.subscriptionTier ? 'outline' : 'default'}
              disabled={plan.id === state.user?.subscriptionTier}
              onClick={() => handleSubscribe(plan.id)}
            >
              {plan.id === state.user?.subscriptionTier ? 'Current Plan' : plan.buttonText}
            </Button>
          </Card>
        ))}
      </div>

      {/* Features Comparison */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-text mb-6 text-center">Feature Comparison</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              <h4 className="font-semibold text-text">Capture & Annotate</h4>
            </div>
            <p className="text-sm text-muted">
              Powerful tools for capturing screenshots, videos, and adding contextual annotations with drawings and comments.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-500" />
              <h4 className="font-semibold text-text">Team Collaboration</h4>
            </div>
            <p className="text-sm text-muted">
              Share visual boards with team members, collaborate in real-time, and manage permissions for different projects.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Crown className="w-5 h-5 text-purple-500" />
              <h4 className="font-semibold text-text">Smart Organization</h4>
            </div>
            <p className="text-sm text-muted">
              Intelligent auto-tagging, advanced search, and custom organization systems to keep your visuals organized.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-500" />
              <h4 className="font-semibold text-text">Enterprise Security</h4>
            </div>
            <p className="text-sm text-muted">
              SOC 2 compliance, SSO integration, advanced user management, and enterprise-grade security features.
            </p>
          </div>
        </div>
      </Card>

      {/* FAQ Section */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-text mb-6 text-center">Frequently Asked Questions</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-text mb-2">Can I upgrade or downgrade anytime?</h4>
            <p className="text-sm text-muted">
              Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades take effect at the next billing cycle.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-text mb-2">What happens to my data if I downgrade?</h4>
            <p className="text-sm text-muted">
              Your data is never deleted. If you exceed plan limits, you'll have read-only access until you upgrade or delete content.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-text mb-2">Do you offer refunds?</h4>
            <p className="text-sm text-muted">
              We offer a 30-day money-back guarantee for annual plans. Monthly plans can be cancelled at any time.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-text mb-2">Is there a free trial?</h4>
            <p className="text-sm text-muted">
              The Free plan serves as our trial. You can upgrade to Pro or Team anytime to access advanced features.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default SubscriptionPage;