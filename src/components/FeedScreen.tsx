
import { Heart, MessageCircle, Share, Plus, MoreHorizontal, Bookmark, Sparkles } from 'lucide-react';
import { useState } from 'react';

const FeedScreen = () => {
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [savedPosts, setSavedPosts] = useState<number[]>([]);
  const [showComments, setShowComments] = useState<number | null>(null);
  const [newComment, setNewComment] = useState('');

  const stories = [
    { name: 'Ana', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150' },
    { name: 'David', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
    { name: 'Avery', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
    { name: 'Emily', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
    { name: 'John', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
    { name: 'Maya', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' },
    { name: 'Alex', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150' }
  ];

  const posts = [
    {
      id: 1,
      user: 'Ana Sadie',
      location: 'Pride March, SF',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      likes: 6247,
      comments: 2156,
      shares: 3142,
      caption: 'Love is love! Amazing energy at today\'s pride march 🏳️‍🌈 #Pride2024 #LoveWins',
      timeAgo: '2h',
      commentsList: [
        { user: 'Maya Chen', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', comment: 'This is absolutely beautiful! 🌈💜', timeAgo: '1h' },
        { user: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150', comment: 'So proud of our community! See you next year! 🥳', timeAgo: '45m' }
      ]
    },
    {
      id: 2,
      user: 'Riley Martinez',
      location: 'Community Center',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800',
      likes: 1893,
      comments: 467,
      shares: 712,
      caption: 'Hosting a workshop on self-acceptance and mental health. Everyone is welcome! 💙 #MentalHealthMatters #SelfLove',
      timeAgo: '4h',
      commentsList: [
        { user: 'Jordan Kim', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', comment: 'Thank you for creating safe spaces like this! 💙', timeAgo: '3h' },
        { user: 'Sam Wilson', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150', comment: 'Wish I could attend! Will there be a recording?', timeAgo: '2h' }
      ]
    },
    {
      id: 3,
      user: 'Jordan Kim',
      location: 'Downtown Art District',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800',
      likes: 3421,
      comments: 892,
      shares: 1456,
      caption: 'Found this amazing mural celebrating queer artists in our community! Art has the power to heal and unite us all ✨🎨 #QueerArt #CommunityLove',
      timeAgo: '6h',
      commentsList: [
        { user: 'Taylor Brooks', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', comment: 'The colors are so vibrant! Who\'s the artist?', timeAgo: '5h' },
        { user: 'Casey Miller', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150', comment: 'I walk by this every day and it makes me smile! 😊', timeAgo: '4h' }
      ]
    },
    {
      id: 4,
      user: 'Taylor Brooks',
      location: 'Local Coffee Shop',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
      likes: 2156,
      comments: 634,
      shares: 423,
      caption: 'Starting my morning with some coding and coffee ☕ Working on a new app to help LGBTQ+ youth find resources and support. Tech for good! 💻🌈 #TechForGood #Coding',
      timeAgo: '8h',
      commentsList: [
        { user: 'Morgan Davis', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150', comment: 'This sounds amazing! Can\'t wait to see it launched!', timeAgo: '7h' },
        { user: 'River Chen', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', comment: 'We need more developers like you! Keep it up! 👏', timeAgo: '6h' }
      ]
    },
    {
      id: 5,
      user: 'Morgan Davis',
      location: 'Beach Sunset Point',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
      image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=800',
      likes: 4782,
      comments: 1234,
      shares: 2341,
      caption: 'Sunset meditation session with my chosen family 🧘‍♀️ Grateful for the people who see and accept me for who I truly am. Family isn\'t always blood - it\'s the people who love you unconditionally 💜 #ChosenFamily #Gratitude',
      timeAgo: '12h',
      commentsList: [
        { user: 'Sage Thompson', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150', comment: 'This is so beautiful! Your chosen family is lucky to have you! 💜', timeAgo: '11h' },
        { user: 'Quinn Rodriguez', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150', comment: 'Nothing beats a sunset with the people you love most! 🌅', timeAgo: '10h' }
      ]
    },
    {
      id: 6,
      user: 'Casey Miller',
      location: 'Annual Pride Festival',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800',
      likes: 5647,
      comments: 1876,
      shares: 3254,
      caption: 'Even our furry friends are celebrating Pride! 🐱🏳️‍🌈 Brought my rescue cat Luna to her first Pride event and she loved all the attention! Animals love unconditionally - we could learn from them 💕 #PridePets #RescueCat',
      timeAgo: '1d',
      commentsList: [
        { user: 'River Patel', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', comment: 'Luna is adorable! She\'s clearly living her best life! 😍', timeAgo: '23h' },
        { user: 'Avery Johnson', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', comment: 'Pets at Pride events are the best! So much joy! 🥰', timeAgo: '22h' }
      ]
    }
  ];

  const handleLike = (postId: number) => {
    setLikedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const handleSave = (postId: number) => {
    setSavedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const handleComment = (postId: number) => {
    setShowComments(showComments === postId ? null : postId);
  };

  const handleAddComment = (postId: number) => {
    if (newComment.trim()) {
      console.log('Adding comment:', newComment, 'to post:', postId);
      setNewComment('');
      setShowComments(null);
    }
  };

  return (
    <div className="p-6 pt-12 animate-fade-in">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between mb-8 animate-slide-in-right">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent">
            VSocial
          </h1>
          <p className="text-sm text-gray-600 font-light tracking-wide">Where authenticity thrives</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse shadow-lg"></div>
          <div className="flex items-center space-x-1 px-3 py-1 bg-white/50 backdrop-blur-md rounded-full">
            <Sparkles size={14} className="text-purple-500" />
            <span className="text-xs font-medium text-gray-700">Live</span>
          </div>
        </div>
      </div>

      {/* Enhanced Stories Section */}
      <div className="flex space-x-4 mb-8 overflow-x-auto pb-2 animate-scale-in">
        <div className="flex flex-col items-center flex-shrink-0 group">
          <div className="w-18 h-18 rounded-full bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200 p-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-lg">
            <div className="w-full h-full rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center">
              <Plus size={28} className="text-purple-500 transition-transform duration-200 group-hover:rotate-90" />
            </div>
          </div>
          <span className="text-xs text-gray-600 mt-2 font-medium">Your Story</span>
        </div>

        {stories.map((story, index) => (
          <div key={index} className="flex flex-col items-center flex-shrink-0 group cursor-pointer">
            <div className="w-18 h-18 rounded-full bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 p-1 transition-all duration-300 group-hover:scale-110 shadow-lg hover:shadow-xl">
              <img
                src={story.avatar}
                alt={story.name}
                className="w-full h-full rounded-full object-cover border-3 border-white"
              />
            </div>
            <span className="text-xs text-gray-600 mt-2 font-medium">{story.name}</span>
          </div>
        ))}
      </div>

      {/* Enhanced Posts */}
      <div className="space-y-8">
        {posts.map((post, index) => (
          <div 
            key={post.id} 
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-500 animate-fade-in hover:scale-[1.02]"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Enhanced Post Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center group cursor-pointer">
                <div className="relative">
                  <img
                    src={post.avatar}
                    alt={post.user}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-md transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="ml-4">
                  <h3 className="font-bold text-gray-800 group-hover:text-purple-600 transition-colors duration-200">{post.user}</h3>
                  <p className="text-xs text-gray-500 font-medium">{post.location} • {post.timeAgo}</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100/50 transition-all duration-200">
                <MoreHorizontal size={20} />
              </button>
            </div>
            
            {post.caption && (
              <p className="text-gray-700 mb-4 text-sm leading-relaxed font-light">{post.caption}</p>
            )}
            
            {/* Enhanced Image Container */}
            <div className="rounded-2xl overflow-hidden mb-4 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <img
                src={post.image}
                alt="Post content"
                className="w-full h-56 object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Enhanced Interaction Buttons */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-6">
                <button 
                  onClick={() => handleLike(post.id)}
                  className="flex items-center space-x-2 hover:scale-110 transition-all duration-300 group"
                >
                  <div className={`p-2 rounded-full transition-all duration-300 ${likedPosts.includes(post.id) ? 'bg-red-50' : 'hover:bg-gray-50'}`}>
                    <Heart 
                      size={22} 
                      className={`transition-all duration-300 ${likedPosts.includes(post.id) ? 'text-red-500 fill-red-500 scale-110' : 'text-gray-600 group-hover:text-red-400'}`} 
                    />
                  </div>
                  <span className="text-sm text-gray-600 font-semibold">
                    {likedPosts.includes(post.id) ? post.likes + 1 : post.likes}
                  </span>
                </button>
                
                <button 
                  onClick={() => handleComment(post.id)}
                  className="flex items-center space-x-2 hover:scale-110 transition-all duration-300 group"
                >
                  <div className="p-2 rounded-full hover:bg-blue-50 transition-all duration-300">
                    <MessageCircle size={22} className="text-gray-600 group-hover:text-blue-500 transition-colors duration-300" />
                  </div>
                  <span className="text-sm text-gray-600 font-semibold">{post.comments}</span>
                </button>
                
                <button className="flex items-center space-x-2 hover:scale-110 transition-all duration-300 group">
                  <div className="p-2 rounded-full hover:bg-green-50 transition-all duration-300">
                    <Share size={22} className="text-gray-600 group-hover:text-green-500 transition-colors duration-300" />
                  </div>
                  <span className="text-sm text-gray-600 font-semibold">{post.shares}</span>
                </button>
              </div>
              
              <button 
                onClick={() => handleSave(post.id)}
                className="hover:scale-110 transition-all duration-300 p-2 rounded-full hover:bg-purple-50"
              >
                <Bookmark 
                  size={22} 
                  className={`transition-all duration-300 ${savedPosts.includes(post.id) ? 'text-purple-500 fill-purple-500 scale-110' : 'text-gray-600 hover:text-purple-400'}`} 
                />
              </button>
            </div>

            {/* Enhanced Comments Section */}
            {showComments === post.id && (
              <div className="border-t pt-4 mt-4 animate-fade-in">
                <div className="space-y-4 mb-4">
                  {post.commentsList.map((comment, index) => (
                    <div key={index} className="flex items-start space-x-3 animate-slide-in-right" style={{ animationDelay: `${index * 50}ms` }}>
                      <img
                        src={comment.avatar}
                        alt={comment.user}
                        className="w-8 h-8 rounded-full object-cover shadow-md"
                      />
                      <div className="flex-1">
                        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl px-4 py-3 shadow-sm">
                          <p className="text-sm font-semibold text-gray-800">{comment.user}</p>
                          <p className="text-sm text-gray-700">{comment.comment}</p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 ml-4">{comment.timeAgo}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Enhanced Comment Input */}
                <div className="flex items-center space-x-3">
                  <img
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150"
                    alt="Your profile"
                    className="w-8 h-8 rounded-full object-cover shadow-md"
                  />
                  <div className="flex-1 flex items-center space-x-2">
                    <input
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Write a comment..."
                      className="flex-1 bg-gray-50 rounded-full px-4 py-3 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-purple-200 transition-all duration-300 shadow-sm"
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full px-6 py-3 text-sm font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      Post
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Enhanced Community Spotlight */}
      <div className="mt-10 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 rounded-3xl p-8 text-white shadow-2xl animate-fade-in hover:shadow-3xl transition-all duration-500">
        <div className="relative">
          <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm"></div>
          <div className="relative">
            <h3 className="font-bold text-xl mb-3 flex items-center space-x-2">
              <Sparkles className="text-yellow-300" />
              <span>Community Spotlight</span>
            </h3>
            <p className="text-sm opacity-90 mb-6 leading-relaxed">
              Join our weekly virtual meetup every Thursday at 7 PM EST. Connect with community members worldwide and share your stories!
            </p>
            <button className="bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-white/30 transition-all duration-300 hover:scale-105 shadow-lg">
              Join Next Meetup
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Trending Topics */}
      <div className="mt-8 bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/50">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center space-x-2">
          <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
          <span>Trending in VSocial</span>
        </h3>
        <div className="space-y-3">
          {['#Pride2024', '#MentalHealthMatters', '#ChosenFamily', '#QueerArt', '#SelfLove'].map((hashtag, index) => (
            <div key={index} className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 cursor-pointer group">
              <span className="text-purple-600 font-semibold text-sm group-hover:text-purple-700">{hashtag}</span>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{Math.floor(Math.random() * 10 + 1)}k posts</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeedScreen;
