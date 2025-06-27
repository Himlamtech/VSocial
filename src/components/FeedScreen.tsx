
import { Heart, MessageCircle, Share, Plus } from 'lucide-react';
import { useState } from 'react';

const FeedScreen = () => {
  const [likedPosts, setLikedPosts] = useState<number[]>([]);

  const stories = [
    { name: 'Ana', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150' },
    { name: 'David', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
    { name: 'Avery', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
    { name: 'Emily', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
    { name: 'John', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' }
  ];

  const posts = [
    {
      id: 1,
      user: 'Ana Sadie',
      location: 'Pride March, SF',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      likes: 6200,
      comments: 2100,
      shares: 3100,
      caption: 'Love is love! Amazing energy at today\'s pride march 🏳️‍🌈'
    },
    {
      id: 2,
      user: 'Riley Martinez',
      location: 'Community Center',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800',
      likes: 1850,
      comments: 425,
      shares: 680,
      caption: 'Hosting a workshop on self-acceptance and mental health. Everyone is welcome! 💙'
    }
  ];

  const handleLike = (postId: number) => {
    setLikedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  return (
    <div className="p-6 pt-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">VSocial</h1>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Connect • Share • Thrive</span>
        </div>
      </div>

      {/* Stories Section */}
      <div className="flex space-x-4 mb-6 overflow-x-auto pb-2">
        {/* Add Your Story */}
        <div className="flex flex-col items-center flex-shrink-0">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-200 to-pink-200 p-0.5 flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
              <Plus size={24} className="text-purple-500" />
            </div>
          </div>
          <span className="text-xs text-gray-600 mt-1">Your Story</span>
        </div>

        {stories.map((story, index) => (
          <div key={index} className="flex flex-col items-center flex-shrink-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 p-0.5">
              <img
                src={story.avatar}
                alt={story.name}
                className="w-full h-full rounded-full object-cover border-2 border-white"
              />
            </div>
            <span className="text-xs text-gray-600 mt-1">{story.name}</span>
          </div>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white/70 backdrop-blur-md rounded-3xl p-4 shadow-lg">
            <div className="flex items-center mb-3">
              <img
                src={post.avatar}
                alt={post.user}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="ml-3 flex-1">
                <h3 className="font-semibold text-gray-800">{post.user}</h3>
                <p className="text-xs text-gray-500">{post.location}</p>
              </div>
              <button className="text-gray-400">
                <span className="text-lg">⋯</span>
              </button>
            </div>
            
            {post.caption && (
              <p className="text-gray-700 mb-3 text-sm">{post.caption}</p>
            )}
            
            <div className="rounded-2xl overflow-hidden mb-3">
              <img
                src={post.image}
                alt="Post content"
                className="w-full h-48 object-cover"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => handleLike(post.id)}
                  className="flex items-center space-x-1"
                >
                  <Heart 
                    size={18} 
                    className={`${likedPosts.includes(post.id) ? 'text-red-500 fill-red-500' : 'text-gray-600'}`} 
                  />
                  <span className="text-sm text-gray-600">
                    {likedPosts.includes(post.id) ? post.likes + 1 : post.likes}
                  </span>
                </button>
                <button className="flex items-center space-x-1">
                  <MessageCircle size={18} className="text-gray-600" />
                  <span className="text-sm text-gray-600">{post.comments}</span>
                </button>
                <button className="flex items-center space-x-1">
                  <Share size={18} className="text-gray-600" />
                  <span className="text-sm text-gray-600">{post.shares}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Community Spotlight */}
      <div className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 text-white">
        <h3 className="font-bold text-lg mb-2">Community Spotlight</h3>
        <p className="text-sm opacity-90 mb-4">
          Join our weekly virtual meetup every Thursday at 7 PM EST. Connect with community members worldwide!
        </p>
        <button className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default FeedScreen;
