
import { Search, MapPin, Users, Calendar } from 'lucide-react';
import { useState } from 'react';

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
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

  return (
    <div className="p-6 pt-12">
      {/* Search Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Discover VSocial</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search people, groups, events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>
      </div>

      {/* Community Groups */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Community Groups</h2>
        <div className="space-y-3">
          {communityGroups.map((group, index) => (
            <div key={index} className="bg-white/70 backdrop-blur-md rounded-3xl p-4 flex items-center space-x-4">
              <img
                src={group.image}
                alt={group.name}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{group.name}</h3>
                <div className="flex items-center space-x-4 mt-1">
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
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                Join
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Suggested People */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">People You May Know</h2>
        <div className="space-y-3">
          {suggestedUsers.map((user, index) => (
            <div key={index} className="bg-white/70 backdrop-blur-md rounded-3xl p-4 flex items-center space-x-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{user.name}</h3>
                <p className="text-sm text-gray-600">{user.bio}</p>
                <p className="text-xs text-gray-500">{user.mutualFriends} mutual friends</p>
              </div>
              <button className="bg-white/70 backdrop-blur-md text-gray-700 px-4 py-2 rounded-full text-sm font-medium border border-gray-200">
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchScreen;
