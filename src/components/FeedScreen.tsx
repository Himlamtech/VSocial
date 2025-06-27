
import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal } from 'lucide-react';
import { useState } from 'react';

const FeedScreen = () => {
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [bookmarkedPosts, setBookmarkedPosts] = useState<number[]>([]);

  const posts = [
    {
      id: 1,
      user: { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
      content: 'Just finished reading an amazing book about self-acceptance. The journey to loving yourself truly is beautiful! 🌈',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600',
      likes: 124,
      comments: 23,
      time: '2h ago'
    },
    {
      id: 2,
      user: { name: 'Jamie Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150' },
      content: 'Pride month reminder: You are valid, you are loved, and you belong! 🏳️‍🌈✨',
      likes: 256,
      comments: 45,
      time: '4h ago'
    },
    {
      id: 3,
      user: { name: 'Riley Thompson', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
      content: 'Community event this weekend! Who\'s joining us for the art workshop? Can\'t wait to create something beautiful together! 🎨',
      image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600',
      likes: 89,
      comments: 12,
      time: '6h ago'
    }
  ];

  const stories = [
    { name: 'Your Story', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150', isOwn: true },
    { name: 'Alex', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
    { name: 'Jamie', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
    { name: 'Riley', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
    { name: 'Sam', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' }
  ];

  const toggleLike = (postId: number) => {
    setLikedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const toggleBookmark = (postId: number) => {
    setBookmarkedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  return (
    <div className="lg:p-6 md:p-4 p-6 pt-12 space-y-6">
      {/* Header - Only show on mobile */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gradient bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            VSocial
          </h1>
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
            <span className="text-white font-semibold text-sm">SM</span>
          </div>
        </div>
      </div>

      {/* Desktop/Tablet Header */}
      <div className="hidden md:block">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Welcome back!</h1>
            <p className="text-gray-600 mt-1">Stay connected with your community</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white font-semibold">SM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stories Section */}
      <div className="mb-6">
        <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
          {stories.map((story, index) => (
            <div key={index} className="flex-shrink-0 text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className={`relative w-16 h-16 rounded-full p-0.5 ${story.isOwn ? 'bg-gradient-to-r from-gray-300 to-gray-400' : 'bg-gradient-to-r from-purple-500 to-pink-500'}`}>
                <img
                  src={story.avatar}
                  alt={story.name}
                  className="w-full h-full rounded-full object-cover bg-white p-0.5"
                />
                {story.isOwn && (
                  <div className="absolute bottom-0 right-0 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">+</span>
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-600 mt-2 truncate w-16">{story.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Posts Feed */}
      <div className="space-y-6">
        {posts.map((post, index) => (
          <div key={post.id} className="bg-white/70 backdrop-blur-md rounded-3xl overflow-hidden shadow-sm animate-fade-in hover-lift" style={{ animationDelay: `${index * 0.1}s` }}>
            {/* Post Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={post.user.avatar}
                  alt={post.user.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">{post.user.name}</h3>
                  <p className="text-sm text-gray-500">{post.time}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <MoreHorizontal size={18} className="text-gray-600" />
              </button>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-3">
              <p className="text-gray-800 leading-relaxed">{post.content}</p>
            </div>

            {/* Post Image */}
            {post.image && (
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt="Post content"
                  className="w-full h-64 lg:h-80 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            )}

            {/* Post Actions */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center space-x-1 transition-all duration-300 ${
                      likedPosts.includes(post.id) ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
                    }`}
                  >
                    <Heart size={20} className={likedPosts.includes(post.id) ? 'fill-current' : ''} />
                    <span className="text-sm font-medium">{post.likes + (likedPosts.includes(post.id) ? 1 : 0)}</span>
                  </button>
                  
                  <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-500 transition-colors">
                    <MessageCircle size={20} />
                    <span className="text-sm font-medium">{post.comments}</span>
                  </button>

                  <button className="text-gray-600 hover:text-green-500 transition-colors">
                    <Share size={20} />
                  </button>
                </div>

                <button 
                  onClick={() => toggleBookmark(post.id)}
                  className={`transition-colors ${
                    bookmarkedPosts.includes(post.id) ? 'text-yellow-500' : 'text-gray-600 hover:text-yellow-500'
                  }`}
                >
                  <Bookmark size={20} className={bookmarkedPosts.includes(post.id) ? 'fill-current' : ''} />
                </button>
              </div>

              {/* Comment Input */}
              <div className="flex items-center space-x-3">
                <img
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150"
                  alt="Your avatar"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <input
                  type="text"
                  placeholder="Add a comment..."
                  className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trending Topics - Desktop/Tablet Only */}
      <div className="hidden md:block">
        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Trending in Community</h3>
          <div className="space-y-3">
            {['#PrideMonth', '#SelfLove', '#CommunitySupport', '#MentalHealthAwareness'].map((tag, index) => (
              <div key={index} className="flex items-center justify-between p-2 hover:bg-purple-50 rounded-lg transition-colors cursor-pointer">
                <span className="text-purple-600 font-medium">{tag}</span>
                <span className="text-sm text-gray-500">{Math.floor(Math.random() * 1000)}+ posts</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedScreen;
