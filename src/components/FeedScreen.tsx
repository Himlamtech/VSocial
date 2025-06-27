
import { Heart, MessageCircle, Share } from 'lucide-react';

const FeedScreen = () => {
  const stories = [
    { name: 'Ana', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150' },
    { name: 'David', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
    { name: 'Avery', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
    { name: 'Emily', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
    { name: 'John', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' }
  ];

  return (
    <div className="p-6 pt-12">
      {/* Stories Section */}
      <div className="flex space-x-4 mb-6 overflow-x-auto pb-2">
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

      {/* Post by Ana Sadie */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-4 mb-6 shadow-lg">
        <div className="flex items-center mb-3">
          <img
            src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150"
            alt="Ana Sadie"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="ml-3">
            <h3 className="font-semibold text-gray-800">Ana Sadie</h3>
            <p className="text-xs text-gray-500">Dhaka, Bangladesh</p>
          </div>
        </div>
        
        <div className="rounded-2xl overflow-hidden mb-3">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800"
            alt="Scenic view"
            className="w-full h-48 object-cover"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-1">
              <Heart size={18} className="text-gray-600" />
              <span className="text-sm text-gray-600">6.2k</span>
            </button>
            <button className="flex items-center space-x-1">
              <MessageCircle size={18} className="text-gray-600" />
              <span className="text-sm text-gray-600">2.1k</span>
            </button>
            <button>
              <Share size={18} className="text-gray-600" />
            </button>
          </div>
          <span className="text-xs text-gray-500">3.1k</span>
        </div>
      </div>

      {/* Second Post */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-4 shadow-lg">
        <div className="flex items-center mb-3">
          <img
            src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150"
            alt="Ana Sadie"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="ml-3">
            <h3 className="font-semibold text-gray-800">Ana Sadie</h3>
            <p className="text-xs text-gray-500">Sunset, Bangladesh</p>
          </div>
        </div>
        
        <div className="rounded-2xl overflow-hidden mb-3 bg-gradient-to-br from-pink-200 to-orange-200 h-32 flex items-center justify-center">
          <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center">
            <div className="w-8 h-8 bg-pink-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedScreen;
