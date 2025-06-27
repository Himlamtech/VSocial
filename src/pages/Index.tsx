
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
      <div className="max-w-sm mx-auto min-h-screen bg-gradient-to-br from-blue-200 via-purple-100 to-pink-100 relative">
        {/* Main Content */}
        <div className="pb-20">
          {renderScreen()}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm">
          <div className="bg-white/80 backdrop-blur-md rounded-t-3xl px-6 py-4 shadow-lg">
            <div className="flex justify-around items-center">
              <button
                onClick={() => setActiveTab('feed')}
                className={`p-3 rounded-full transition-colors ${
                  activeTab === 'feed' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'text-gray-600'
                }`}
              >
                <Home size={20} />
              </button>
              <button
                onClick={() => setActiveTab('search')}
                className={`p-3 rounded-full transition-colors ${
                  activeTab === 'search' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'text-gray-600'
                }`}
              >
                <Search size={20} />
              </button>
              <button
                onClick={() => setActiveTab('create')}
                className={`p-3 rounded-full transition-colors ${
                  activeTab === 'create' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                }`}
              >
                <Plus size={20} />
              </button>
              <button
                onClick={() => setActiveTab('message')}
                className={`p-3 rounded-full transition-colors ${
                  activeTab === 'message' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'text-gray-600'
                }`}
              >
                <MessageCircle size={20} />
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`p-3 rounded-full transition-colors ${
                  activeTab === 'profile' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'text-gray-600'
                }`}
              >
                <User size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
