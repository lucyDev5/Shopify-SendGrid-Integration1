import React, { useState } from 'react';
import { 
  BarChart3, 
  Settings, 
  Activity, 
  Users, 
  Mail, 
  ShoppingCart,
  Eye,
  UserCheck,
  UserX,
  Zap,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  Filter,
  Search,
  Bell,
  Play,
  Pause,
  Edit3,
  MoreHorizontal,
  Calendar,
  DollarSign,
  Target,
  Sparkles
} from 'lucide-react';

interface Flow {
  id: string;
  name: string;
  type: 'cart' | 'checkout' | 'browse' | 'winback' | 'welcome' | 'sunset';
  status: 'active' | 'paused' | 'draft';
  triggers: number;
  conversion: number;
  revenue: number;
  description: string;
  image: string;
}

interface Event {
  id: string;
  type: string;
  customer: string;
  timestamp: string;
  status: 'sent' | 'pending' | 'failed';
  flow: string;
  avatar: string;
}

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedFlow, setSelectedFlow] = useState<string | null>(null);

  const flows: Flow[] = [
    {
      id: '1',
      name: 'Abandoned Cart Recovery',
      type: 'cart',
      status: 'active',
      triggers: 1247,
      conversion: 18.3,
      revenue: 23450,
      description: 'Recover lost sales with personalized cart reminders',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '2',
      name: 'Checkout Completion',
      type: 'checkout',
      status: 'active',
      triggers: 892,
      conversion: 87.2,
      revenue: 45230,
      description: 'Guide customers through successful checkout',
      image: 'https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '3',
      name: 'Browse Abandonment',
      type: 'browse',
      status: 'active',
      triggers: 2341,
      conversion: 12.1,
      revenue: 8970,
      description: 'Re-engage visitors who viewed products',
      image: 'https://images.pexels.com/photos/972995/pexels-photo-972995.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '4',
      name: 'Win-back Campaign',
      type: 'winback',
      status: 'paused',
      triggers: 456,
      conversion: 8.7,
      revenue: 5680,
      description: 'Reactivate dormant customers with special offers',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '5',
      name: 'Welcome Series',
      type: 'welcome',
      status: 'active',
      triggers: 678,
      conversion: 34.2,
      revenue: 15670,
      description: 'Onboard new customers with engaging content',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '6',
      name: 'Sunset/Reactivation',
      type: 'sunset',
      status: 'draft',
      triggers: 0,
      conversion: 0,
      revenue: 0,
      description: 'Final attempt to retain churning customers',
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const recentEvents: Event[] = [
    { 
      id: '1', 
      type: 'Cart Abandoned', 
      customer: 'sarah.johnson@email.com', 
      timestamp: '2 min ago', 
      status: 'sent', 
      flow: 'Abandoned Cart Recovery',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    { 
      id: '2', 
      type: 'Checkout Started', 
      customer: 'mike.wilson@email.com', 
      timestamp: '5 min ago', 
      status: 'pending', 
      flow: 'Checkout Completion',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    { 
      id: '3', 
      type: 'Browse Session', 
      customer: 'emma.davis@email.com', 
      timestamp: '8 min ago', 
      status: 'sent', 
      flow: 'Browse Abandonment',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    { 
      id: '4', 
      type: 'New Signup', 
      customer: 'alex.brown@email.com', 
      timestamp: '12 min ago', 
      status: 'sent', 
      flow: 'Welcome Series',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    { 
      id: '5', 
      type: 'Purchase Complete', 
      customer: 'lisa.taylor@email.com', 
      timestamp: '15 min ago', 
      status: 'sent', 
      flow: 'Checkout Completion',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100'
    }
  ];

  const getFlowIcon = (type: string) => {
    switch (type) {
      case 'cart': return ShoppingCart;
      case 'checkout': return CheckCircle;
      case 'browse': return Eye;
      case 'winback': return UserCheck;
      case 'welcome': return UserX;
      case 'sunset': return Zap;
      default: return Activity;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'sent': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const StatCard = ({ icon: Icon, title, value, change, color, bgImage }: {
    icon: any;
    title: string;
    value: string;
    change: string;
    color: string;
    bgImage?: string;
  }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 group">
      {bgImage && (
        <div className="h-24 bg-gradient-to-r from-blue-500/10 to-purple-500/10 relative overflow-hidden">
          <img 
            src={bgImage} 
            alt="" 
            className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
            <p className={`text-sm font-medium mt-2 flex items-center ${color}`}>
              <TrendingUp className="w-4 h-4 mr-1" />
              {change}
            </p>
          </div>
          <div className={`p-3 rounded-lg ${color === 'text-green-600' ? 'bg-green-100' : color === 'text-blue-600' ? 'bg-blue-100' : 'bg-purple-100'}`}>
            <Icon className={`w-6 h-6 ${color === 'text-green-600' ? 'text-green-600' : color === 'text-blue-600' ? 'text-blue-600' : 'text-purple-600'}`} />
          </div>
        </div>
      </div>
    </div>
  );

  const FlowCard = ({ flow }: { flow: Flow }) => {
    const Icon = getFlowIcon(flow.type);
    
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
           onClick={() => setSelectedFlow(flow.id)}>
        <div className="relative h-48 overflow-hidden">
          <img 
            src={flow.image} 
            alt={flow.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          <div className="absolute top-4 left-4">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(flow.status)}`}>
              {flow.status}
            </span>
          </div>
          <div className="absolute top-4 right-4">
            <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
              <Icon className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="font-semibold text-white text-lg mb-1">{flow.name}</h3>
            <p className="text-white/80 text-sm">{flow.description}</p>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Triggers</p>
              <p className="text-xl font-bold text-gray-900">{flow.triggers.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Conversion</p>
              <p className="text-xl font-bold text-gray-900">{flow.conversion}%</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Revenue</p>
              <p className="text-xl font-bold text-gray-900">${flow.revenue.toLocaleString()}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-2">
              {flow.status === 'active' ? (
                <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900">
                  <Pause className="w-4 h-4" />
                  <span>Pause</span>
                </button>
              ) : (
                <button className="flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-700">
                  <Play className="w-4 h-4" />
                  <span>Activate</span>
                </button>
              )}
              <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900">
                <Edit3 className="w-4 h-4" />
                <span>Edit</span>
              </button>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">AutoFlow</h1>
                  <p className="text-sm text-gray-600">Shopify + SendGrid Integration</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Bell className="w-5 h-5 text-gray-400" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              <img 
                src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100" 
                alt="Profile" 
                className="w-8 h-8 rounded-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'flows', label: 'Automation Flows', icon: Activity },
              { id: 'events', label: 'Event Log', icon: Users },
              { id: 'campaigns', label: 'SendGrid Status', icon: Mail },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-700 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl overflow-hidden">
              <div className="absolute inset-0">
                <img 
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                  alt="E-commerce automation" 
                  className="w-full h-full object-cover opacity-20"
                />
              </div>
              <div className="relative px-8 py-12">
                <div className="max-w-2xl">
                  <h2 className="text-3xl font-bold text-white mb-4">
                    Automate Your E-commerce Success
                  </h2>
                  <p className="text-blue-100 text-lg mb-6">
                    Transform abandoned carts into revenue with intelligent email automation. 
                    Connect Shopify events to SendGrid campaigns seamlessly.
                  </p>
                  <div className="flex items-center space-x-4">
                    <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center space-x-2">
                      <Sparkles className="w-4 h-4" />
                      <span>Create New Flow</span>
                    </button>
                    <button className="border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors">
                      View Analytics
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                icon={Activity}
                title="Active Flows"
                value="4"
                change="+2 this month"
                color="text-green-600"
                bgImage="https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=400"
              />
              <StatCard
                icon={Users}
                title="Total Triggers"
                value="5,614"
                change="+12.5% vs last month"
                color="text-blue-600"
                bgImage="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400"
              />
              <StatCard
                icon={Mail}
                title="Emails Sent"
                value="18,429"
                change="+8.2% vs last month"
                color="text-purple-600"
                bgImage="https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=400"
              />
              <StatCard
                icon={TrendingUp}
                title="Revenue Generated"
                value="$98,070"
                change="+23.1% vs last month"
                color="text-green-600"
                bgImage="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=400"
              />
            </div>

            {/* Quick Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Top Performing Flows */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="relative h-32 bg-gradient-to-r from-green-500 to-blue-500">
                  <img 
                    src="https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Performance" 
                    className="w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-green-600/80 to-blue-600/80"></div>
                  <div className="absolute bottom-4 left-6">
                    <h3 className="text-lg font-semibold text-white">Top Performing Flows</h3>
                    <p className="text-green-100 text-sm">Highest conversion rates this month</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {flows.slice(0, 3).map((flow) => {
                      const Icon = getFlowIcon(flow.type);
                      return (
                        <div key={flow.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <div className="flex items-center space-x-3">
                            <div className="relative">
                              <img 
                                src={flow.image} 
                                alt={flow.name}
                                className="w-10 h-10 rounded-lg object-cover"
                              />
                              <div className="absolute -bottom-1 -right-1 p-1 bg-white rounded-full shadow-sm">
                                <Icon className="w-3 h-3 text-blue-600" />
                              </div>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{flow.name}</p>
                              <p className="text-sm text-gray-600">{flow.triggers} triggers</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">{flow.conversion}%</p>
                            <p className="text-sm text-gray-600">conversion</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="relative h-32 bg-gradient-to-r from-purple-500 to-pink-500">
                  <img 
                    src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Activity" 
                    className="w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/80 to-pink-600/80"></div>
                  <div className="absolute bottom-4 left-6">
                    <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
                    <p className="text-purple-100 text-sm">Live customer interactions</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {recentEvents.slice(0, 5).map((event) => (
                      <div key={event.id} className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <img 
                              src={event.avatar} 
                              alt={event.customer}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                              event.status === 'sent' ? 'bg-green-400' : 
                              event.status === 'pending' ? 'bg-yellow-400' : 'bg-red-400'
                            }`}></div>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{event.type}</p>
                            <p className="text-sm text-gray-600">{event.customer}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                            {event.status}
                          </span>
                          <p className="text-xs text-gray-600 mt-1">{event.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Flows Tab */}
        {activeTab === 'flows' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Automation Flows</h2>
                <p className="text-gray-600 mt-1">Create and manage your email automation workflows</p>
              </div>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2 shadow-lg">
                <Sparkles className="w-4 h-4" />
                <span>Create New Flow</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {flows.map((flow) => (
                <FlowCard key={flow.id} flow={flow} />
              ))}
            </div>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Event Log</h2>
                <p className="text-gray-600 mt-1">Monitor real-time customer interactions and email triggers</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search events..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Filter className="w-4 h-4" />
                  <span>Filter</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Flow</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {recentEvents.map((event) => (
                      <tr key={event.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <img 
                              src={event.avatar} 
                              alt={event.customer}
                              className="w-8 h-8 rounded-full object-cover mr-3"
                            />
                            <span className="text-sm font-medium text-gray-900">{event.customer}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className={`w-2 h-2 rounded-full mr-3 ${
                              event.status === 'sent' ? 'bg-green-400' : 
                              event.status === 'pending' ? 'bg-yellow-400' : 'bg-red-400'
                            }`}></div>
                            <span className="text-sm font-medium text-gray-900">{event.type}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{event.flow}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(event.status)}`}>
                            {event.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{event.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SendGrid Status Tab */}
        {activeTab === 'campaigns' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">SendGrid Campaign Status</h2>
              <p className="text-gray-600 mt-1">Monitor email delivery performance and API health</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="relative h-32 bg-gradient-to-r from-indigo-500 to-purple-500">
                  <img 
                    src="https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Campaigns" 
                    className="w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/80 to-purple-600/80"></div>
                  <div className="absolute bottom-4 left-6">
                    <h3 className="text-lg font-semibold text-white">Active Campaigns</h3>
                    <p className="text-indigo-100 text-sm">Real-time email performance metrics</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {[
                      { name: 'Abandoned Cart Series', status: 'Active', sent: '1,247', open_rate: '24.3%', click_rate: '8.7%', image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=100' },
                      { name: 'Welcome Email Sequence', status: 'Active', sent: '678', open_rate: '45.2%', click_rate: '12.1%', image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=100' },
                      { name: 'Browse Abandonment', status: 'Active', sent: '2,341', open_rate: '18.9%', click_rate: '4.2%', image: 'https://images.pexels.com/photos/972995/pexels-photo-972995.jpeg?auto=compress&cs=tinysrgb&w=100' },
                      { name: 'Win-back Campaign', status: 'Paused', sent: '456', open_rate: '12.7%', click_rate: '3.8%', image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=100' }
                    ].map((campaign, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div className="flex items-center space-x-3">
                          <img 
                            src={campaign.image} 
                            alt={campaign.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-medium text-gray-900">{campaign.name}</p>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                                campaign.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {campaign.status}
                              </span>
                              <span className="text-sm text-gray-600">{campaign.sent} sent</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Open: {campaign.open_rate}</p>
                          <p className="text-sm text-gray-600">Click: {campaign.click_rate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="relative h-32 bg-gradient-to-r from-green-500 to-teal-500">
                  <img 
                    src="https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=400" 
                    alt="API Status" 
                    className="w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-green-600/80 to-teal-600/80"></div>
                  <div className="absolute bottom-4 left-6">
                    <h3 className="text-lg font-semibold text-white">API Status</h3>
                    <p className="text-green-100 text-sm">System health monitoring</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Shopify Webhook</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-green-600 font-medium">Connected</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">SendGrid API</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-green-600 font-medium">Connected</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Rate Limit</span>
                      <span className="text-sm text-gray-900 font-medium">98% Available</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Last Sync</span>
                      <span className="text-sm text-gray-900 font-medium">2 min ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
              <p className="text-gray-600 mt-1">Configure your Shopify and SendGrid integrations</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="relative h-24 bg-gradient-to-r from-green-500 to-blue-500">
                  <img 
                    src="https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600" 
                    alt="Shopify" 
                    className="w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-green-600/80 to-blue-600/80"></div>
                  <div className="absolute bottom-3 left-6">
                    <h3 className="text-lg font-semibold text-white">Shopify Configuration</h3>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Store URL</label>
                      <input
                        type="text"
                        value="demo-store.myshopify.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Webhook Endpoint</label>
                      <input
                        type="text"
                        value="https://api.autoflow.com/webhooks/shopify"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">API Version</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option>2023-10</option>
                        <option>2023-07</option>
                        <option>2023-04</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="relative h-24 bg-gradient-to-r from-purple-500 to-pink-500">
                  <img 
                    src="https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=600" 
                    alt="SendGrid" 
                    className="w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/80 to-pink-600/80"></div>
                  <div className="absolute bottom-3 left-6">
                    <h3 className="text-lg font-semibold text-white">SendGrid Configuration</h3>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">API Key</label>
                      <input
                        type="password"
                        value="SG.••••••••••••••••••••••••••"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Sender Email</label>
                      <input
                        type="email"
                        value="noreply@demo-store.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Sender Name</label>
                      <input
                        type="text"
                        value="Demo Store"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="relative h-24 bg-gradient-to-r from-indigo-500 to-cyan-500">
                <img 
                  src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Automation" 
                  className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/80 to-cyan-600/80"></div>
                <div className="absolute bottom-3 left-6">
                  <h3 className="text-lg font-semibold text-white">Automation Settings</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center space-x-3">
                      <input type="checkbox" checked className="form-checkbox h-4 w-4 text-blue-600 rounded" />
                      <span className="text-sm text-gray-700">Enable cart abandonment tracking</span>
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center space-x-3">
                      <input type="checkbox" checked className="form-checkbox h-4 w-4 text-blue-600 rounded" />
                      <span className="text-sm text-gray-700">Enable browse abandonment tracking</span>
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center space-x-3">
                      <input type="checkbox" checked className="form-checkbox h-4 w-4 text-blue-600 rounded" />
                      <span className="text-sm text-gray-700">Enable customer journey tracking</span>
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center space-x-3">
                      <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600 rounded" />
                      <span className="text-sm text-gray-700">Enable advanced segmentation</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;