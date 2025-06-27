
import { Search, MapPin, Users, Calendar, Filter } from 'lucide-react';
import { useState } from 'react';

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  
  const communityGroups = [
    { name: 'Pride Month Events', members: '2.3k', location: 'Global', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400' },
    { name: 'LGBT+ Book Club', members: '845', location: 'Virtual', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400' },
    { name: 'Queer Artists Unite', members: '1.2k', location: 'NYC', image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400' },
    { name: 'Trans Support Group', members: '967', location: 'LA', image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400' }
  ];

  const suggestedUsers = [
    { name: 'Alex Rivera', bio: 'Artist & Activist', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', mutualFriends: 12 },
    { name: 'Jamie Chen', bio: 'Community Organizer', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150', mutualFriends: 8 },
    { name: 'Riley Thompson', bio: 'Writer & Blogger', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150', mutualFriends: 5 },
  ];

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'people', label: 'People' },
    { key: 'groups', label: 'Groups' },
    { key: 'events', label: 'Events' }
  ];

  return (
    <div className="lg:p-6 md:p-4 p-6 pt-12 max-w-4xl mx-auto">
      {/* Search Header */}
      <div className="mb-8">
        <div className="hidden md:block mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Discover VSocial</h1>
          <p className="text-gray-600">Find people, groups, and communities that inspire you</p>
        </div>
        
        <div className="md:hidden mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Discover</h1>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search people, groups, events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
          />
          <button className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-purple-500 transition-colors">
            <Filter size={20} />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeFilter === filter.key
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'bg-white/70 text-gray-600 hover:bg-purple-50'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-2 lg:gap-8 space-y-8 lg:space-y-0">
        {/* Community Groups */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Community Groups</h2>
            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {communityGroups.map((group, index) => (
              <div key={index} className="bg-white/70 backdrop-blur-md rounded-3xl p-4 flex items-center space-x-4 hover-lift animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <img
                  src={group.image}
                  alt={group.name}
                  className="w-16 h-16 rounded-2xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{group.name}</h3>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-1">
                      <Users size={14} className="text-gray-500" />
                      <span className="text-sm text-gray-600">{group.members}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin size={14} className="text-gray-500" />
                      <span className="text-sm text-gray-600">{group.location}</span>
                    </div>
                  </div>
                </div>
                <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all">
                  Join
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested People */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">People You May Know</h2>
            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {suggestedUsers.map((user, index) => (
              <div key={index} className="bg-white/70 backdrop-blur-md rounded-3xl p-4 flex items-center space-x-4 hover-lift animate-fade-in" style={{ animationDelay: `${(index + 4) * 0.1}s` }}>
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{user.name}</h3>
                  <p className="text-sm text-gray-600">{user.bio}</p>
                  <p className="text-xs text-gray-500 mt-1">{user.mutualFriends} mutual friends</p>
                </div>
                <button className="bg-white/70 backdrop-blur-md text-gray-700 px-4 py-2 rounded-full text-sm font-medium border border-gray-200 hover:bg-purple-50 hover:text-purple-600 transition-all">
                  Connect
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trending Topics - Web Only */}
      <div className="hidden lg:block mt-12">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Trending Topics</h2>
        <div className="grid grid-cols-2 gap-4">
          {['#PrideMonth', '#SelfLove', '#CommunitySupport', '#MentalHealthAwareness', '#ArtTherapy', '#QueerBooks'].map((tag, index) => (
            <div key={index} className="bg-white/70 backdrop-blur-md rounded-2xl p-4 hover-lift cursor-pointer transition-all">
              <div className="flex items-center justify-between">
                <span className="text-purple-600 font-semibold">{tag}</span>
                <span className="text-sm text-gray-500">{Math.floor(Math.random() * 1000)}+</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">Trending in Community</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchScreen;
