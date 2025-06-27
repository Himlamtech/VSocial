
import { Heart, MessageCircle, Share, Plus, MoreHorizontal, Bookmark } from 'lucide-react';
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
      // In a real app, this would send the comment to the backend
      console.log('Adding comment:', newComment, 'to post:', postId);
      setNewComment('');
      setShowComments(null);
    }
  };

  return (
    <div className="p-6 pt-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">VSocial</h1>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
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
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <img
                  src={post.avatar}
                  alt={post.user}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="ml-3">
                  <h3 className="font-semibold text-gray-800">{post.user}</h3>
                  <p className="text-xs text-gray-500">{post.location} • {post.timeAgo}</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal size={20} />
              </button>
            </div>
            
            {post.caption && (
              <p className="text-gray-700 mb-3 text-sm leading-relaxed">{post.caption}</p>
            )}
            
            <div className="rounded-2xl overflow-hidden mb-3">
              <img
                src={post.image}
                alt="Post content"
                className="w-full h-48 object-cover"
              />
            </div>

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => handleLike(post.id)}
                  className="flex items-center space-x-1 hover:scale-105 transition-transform"
                >
                  <Heart 
                    size={20} 
                    className={`${likedPosts.includes(post.id) ? 'text-red-500 fill-red-500' : 'text-gray-600'}`} 
                  />
                  <span className="text-sm text-gray-600 font-medium">
                    {likedPosts.includes(post.id) ? post.likes + 1 : post.likes}
                  </span>
                </button>
                <button 
                  onClick={() => handleComment(post.id)}
                  className="flex items-center space-x-1 hover:scale-105 transition-transform"
                >
                  <MessageCircle size={20} className="text-gray-600" />
                  <span className="text-sm text-gray-600 font-medium">{post.comments}</span>
                </button>
                <button className="flex items-center space-x-1 hover:scale-105 transition-transform">
                  <Share size={20} className="text-gray-600" />
                  <span className="text-sm text-gray-600 font-medium">{post.shares}</span>
                </button>
              </div>
              <button 
                onClick={() => handleSave(post.id)}
                className="hover:scale-105 transition-transform"
              >
                <Bookmark 
                  size={20} 
                  className={`${savedPosts.includes(post.id) ? 'text-purple-500 fill-purple-500' : 'text-gray-600'}`} 
                />
              </button>
            </div>

            {/* Comments Section */}
            {showComments === post.id && (
              <div className="border-t pt-3 mt-3">
                <div className="space-y-3 mb-3">
                  {post.commentsList.map((comment, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <img
                        src={comment.avatar}
                        alt={comment.user}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="bg-gray-100 rounded-2xl px-3 py-2">
                          <p className="text-sm font-semibold text-gray-800">{comment.user}</p>
                          <p className="text-sm text-gray-700">{comment.comment}</p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 ml-3">{comment.timeAgo}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center space-x-2">
                  <img
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150"
                    alt="Your profile"
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="flex-1 flex items-center space-x-2">
                    <input
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Write a comment..."
                      className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-purple-200"
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full px-4 py-2 text-sm font-medium hover:shadow-md transition-shadow"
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

      {/* Community Spotlight */}
      <div className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 text-white">
        <h3 className="font-bold text-lg mb-2">Community Spotlight</h3>
        <p className="text-sm opacity-90 mb-4">
          Join our weekly virtual meetup every Thursday at 7 PM EST. Connect with community members worldwide and share your stories!
        </p>
        <button className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/30 transition-colors">
          Join Next Meetup
        </button>
      </div>

      {/* Trending Topics */}
      <div className="mt-6 bg-white/70 backdrop-blur-md rounded-3xl p-4">
        <h3 className="font-bold text-gray-800 mb-3">Trending in VSocial</h3>
        <div className="space-y-2">
          {['#Pride2024', '#MentalHealthMatters', '#ChosenFamily', '#QueerArt', '#SelfLove'].map((hashtag, index) => (
            <div key={index} className="flex items-center justify-between py-1">
              <span className="text-purple-600 font-medium text-sm">{hashtag}</span>
              <span className="text-xs text-gray-500">{Math.floor(Math.random() * 10 + 1)}k posts</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeedScreen;
