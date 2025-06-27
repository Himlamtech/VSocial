
import { Settings, Edit, Share, MapPin, Calendar, Heart, Users, MessageCircle, Camera, Plus } from 'lucide-react';
import { useState } from 'react';

const ProfileScreen = () => {
  const [activeTab, setActiveTab] = useState('posts');
  const [isFollowing, setIsFollowing] = useState(false);

  const userPosts = [
    { id: 1, image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400', likes: 342, comments: 28 },
    { id: 2, image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400', likes: 189, comments: 15 },
    { id: 3, image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400', likes: 567, comments: 43 },
    { id: 4, image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400', likes: 234, comments: 19 },
    { id: 5, image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400', likes: 789, comments: 62 },
    { id: 6, image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=400', likes: 445, comments: 31 },
    { id: 7, image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400', likes: 123, comments: 8 },
    { id: 8, image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400', likes: 678, comments: 52 },
    { id: 9, image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400', likes: 356, comments: 24 }
  ];

  const savedPosts = [
    { id: 1, image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400', likes: 2156, comments: 342 },
    { id: 2, image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400', likes: 1847, comments: 218 },
    { id: 3, image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400', likes: 3421, comments: 567 },
    { id: 4, image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=400', likes: 987, comments: 134 }
  ];

  const achievements = [
    { title: 'Community Builder', icon: '🏗️', description: 'Created 5+ meaningful discussions', earned: true },
    { title: 'Support Hero', icon: '🦸', description: 'Helped 50+ community members', earned: true },
    { title: 'Pride Advocate', icon: '🌈', description: 'Participated in Pride events', earned: true },
    { title: 'Storyteller', icon: '📖', description: 'Shared 100+ posts', earned: false },
    { title: 'Connector', icon: '🤝', description: 'Made 200+ connections', earned: false }
  ];

  return (
    <div className="p-6 pt-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Profile</h1>
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-full bg-white/70 backdrop-blur-md hover:bg-white/90 transition-colors">
            <Share size={20} className="text-gray-600" />
          </button>
          <button className="p-2 rounded-full bg-white/70 backdrop-blur-md hover:bg-white/90 transition-colors">
            <Settings size={20} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 mb-6">
        <div className="flex items-center space-x-4 mb-4">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150"
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <button className="absolute bottom-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow">
              <Camera size={14} />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-800">Sophia Maria</h2>
            <p className="text-gray-600 mb-2">Living authentically 🌈 | Mental Health Advocate | Art Lover</p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <MapPin size={14} />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar size={14} />
                <span>Joined March 2023</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-around mb-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-800">156</p>
            <p className="text-sm text-gray-600">Posts</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-800">2.3k</p>
            <p className="text-sm text-gray-600">Followers</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-800">847</p>
            <p className="text-sm text-gray-600">Following</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-800">4.7k</p>
            <p className="text-sm text-gray-600">Likes</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-3 rounded-full font-medium hover:shadow-lg transition-shadow flex items-center justify-center space-x-2">
            <Edit size={16} />
            <span>Edit Profile</span>
          </button>
          <button
            onClick={() => setIsFollowing(!isFollowing)}
            className={`flex-1 px-4 py-3 rounded-full font-medium transition-colors flex items-center justify-center space-x-2 ${
              isFollowing
                ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                : 'bg-white border-2 border-purple-300 text-purple-600 hover:bg-purple-50'
            }`}
          >
            <Users size={16} />
            <span>{isFollowing ? 'Following' : 'Follow'}</span>
          </button>
          <button className="bg-white border-2 border-purple-300 text-purple-600 px-4 py-3 rounded-full font-medium hover:bg-purple-50 transition-colors">
            <MessageCircle size={16} />
          </button>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-4 mb-6">
        <h3 className="font-bold text-gray-800 mb-3 flex items-center space-x-2">
          <span>🏆</span>
          <span>Achievements</span>
        </h3>
        <div className="grid grid-cols-5 gap-3">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`text-center p-2 rounded-2xl transition-colors ${
                achievement.earned 
                  ? 'bg-gradient-to-br from-yellow-100 to-orange-100 border-2 border-yellow-300' 
                  : 'bg-gray-100 border-2 border-gray-200 opacity-50'
              }`}
            >
              <div className="text-2xl mb-1">{achievement.icon}</div>
              <p className="text-xs font-medium text-gray-700">{achievement.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white/70 backdrop-blur-md rounded-full p-1 mb-6">
        <button
          onClick={() => setActiveTab('posts')}
          className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-colors ${
            activeTab === 'posts'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          My Posts
        </button>
        <button
          onClick={() => setActiveTab('saved')}
          className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-colors ${
            activeTab === 'saved'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Saved
        </button>
        <button
          onClick={() => setActiveTab('tagged')}
          className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-colors ${
            activeTab === 'tagged'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Tagged
        </button>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-3 gap-2">
        {activeTab === 'posts' && userPosts.map((post) => (
          <div key={post.id} className="relative aspect-square rounded-2xl overflow-hidden bg-white/70 backdrop-blur-md hover:scale-105 transition-transform">
            <img
              src={post.image}
              alt="Post"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity">
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white text-sm">
                <div className="flex items-center space-x-1">
                  <Heart size={14} />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MessageCircle size={14} />
                  <span>{post.comments}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {activeTab === 'saved' && savedPosts.map((post) => (
          <div key={post.id} className="relative aspect-square rounded-2xl overflow-hidden bg-white/70 backdrop-blur-md hover:scale-105 transition-transform">
            <img
              src={post.image}
              alt="Saved post"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity">
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white text-sm">
                <div className="flex items-center space-x-1">
                  <Heart size={14} />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MessageCircle size={14} />
                  <span>{post.comments}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {activeTab === 'tagged' && (
          <div className="col-span-3 flex flex-col items-center justify-center py-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full flex items-center justify-center mb-4">
              <Plus size={32} className="text-purple-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">No tagged posts yet</h3>
            <p className="text-gray-600 text-sm">Posts you're tagged in will appear here</p>
          </div>
        )}
      </div>

      {/* Community Stats */}
      <div className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 text-white">
        <h3 className="font-bold text-lg mb-2">Community Impact</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-2xl font-bold">127</p>
            <p className="text-sm opacity-90">People helped</p>
          </div>
          <div>
            <p className="text-2xl font-bold">43</p>
            <p className="text-sm opacity-90">Discussions started</p>
          </div>
          <div>
            <p className="text-2xl font-bold">89%</p>
            <p className="text-sm opacity-90">Positive feedback</p>
          </div>
          <div>
            <p className="text-2xl font-bold">12</p>
            <p className="text-sm opacity-90">Events attended</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
