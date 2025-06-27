
import { useState } from 'react';
import { Home, Search, Plus, MessageCircle, User } from 'lucide-react';
import FeedScreen from '../components/FeedScreen';
import ProfileScreen from '../components/ProfileScreen';
import MessageScreen from '../components/MessageScreen';
import SearchScreen from '../components/SearchScreen';
import CreatePostScreen from '../components/CreatePostScreen';

const Index = () => {
  const [activeTab, setActiveTab] = useState('feed');

  const renderScreen = () => {
    switch (activeTab) {
      case 'feed':
        return <FeedScreen />;
      case 'search':
        return <SearchScreen />;
      case 'create':
        return <CreatePostScreen onBack={() => setActiveTab('feed')} />;
      case 'message':
        return <MessageScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <FeedScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-100 to-pink-100">
      {/* Desktop Layout */}
      <div className="hidden lg:flex">
        {/* Left Sidebar Navigation */}
        <div className="w-64 fixed left-0 top-0 h-full bg-white/90 backdrop-blur-xl shadow-xl p-6">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gradient bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              VSocial
            </h1>
            <p className="text-gray-600 text-sm mt-1">Connect & Share</p>
          </div>
          
          <nav className="space-y-2">
            {[
              { key: 'feed', icon: Home, label: 'Home' },
              { key: 'search', icon: Search, label: 'Discover' },
              { key: 'create', icon: Plus, label: 'Create' },
              { key: 'message', icon: MessageCircle, label: 'Messages' },
              { key: 'profile', icon: User, label: 'Profile' }
            ].map(({ key, icon: Icon, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ${
                  activeTab === key 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 ml-64">
          <div className="max-w-4xl mx-auto">
            {renderScreen()}
          </div>
        </div>
      </div>

      {/* Tablet Layout */}
      <div className="hidden md:flex lg:hidden">
        {/* Top Navigation */}
        <div className="w-full">
          <div className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-xl shadow-lg z-20 px-6 py-4">
            <div className="flex items-center justify-between max-w-4xl mx-auto">
              <h1 className="text-xl font-bold text-gradient bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                VSocial
              </h1>
              <div className="flex space-x-1">
                {[
                  { key: 'feed', icon: Home },
                  { key: 'search', icon: Search },
                  { key: 'create', icon: Plus },
                  { key: 'message', icon: MessageCircle },
                  { key: 'profile', icon: User }
                ].map(({ key, icon: Icon }) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`p-2 rounded-full transition-all duration-300 ${
                      activeTab === key 
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                        : 'text-gray-600 hover:text-purple-500 hover:bg-purple-50'
                    }`}
                  >
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="pt-20 max-w-3xl mx-auto">
            {renderScreen()}
          </div>
        </div>
      </div>

      {/* Mobile Layout (Original) */}
      <div className="md:hidden">
        <div className="max-w-sm mx-auto min-h-screen bg-gradient-to-br from-blue-200 via-purple-100 to-pink-100 relative overflow-hidden">
          {/* Cinematic background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-pink-300/10 to-blue-300/20 animate-pulse"></div>
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/30 to-transparent"></div>
          
          {/* Main Content */}
          <div className="relative z-10 pb-20 transition-all duration-500 ease-in-out">
            <div className="animate-scale-in">
              {renderScreen()}
            </div>
          </div>

          {/* Enhanced Bottom Navigation */}
          <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm z-20">
            <div className="bg-white/90 backdrop-blur-xl rounded-t-3xl px-6 py-4 shadow-2xl border-t border-white/50">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-blue-500/5 rounded-t-3xl"></div>
              
              <div className="relative flex justify-around items-center">
                {[
                  { key: 'feed', icon: Home, label: 'Home' },
                  { key: 'search', icon: Search, label: 'Search' },
                  { key: 'create', icon: Plus, label: 'Create' },
                  { key: 'message', icon: MessageCircle, label: 'Message' },
                  { key: 'profile', icon: User, label: 'Profile' }
                ].map(({ key, icon: Icon, label }) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`group relative p-3 rounded-full transition-all duration-300 transform hover:scale-110 ${
                      activeTab === key 
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                        : 'text-gray-600 hover:text-purple-500'
                    }`}
                  >
                    <Icon size={20} className="transition-transform duration-200 group-hover:scale-105" />
                    {activeTab === key && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-pulse"></div>
                    )}
                    <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
