
import { ArrowLeft, Camera, MapPin, Users, Smile, ImageIcon } from 'lucide-react';
import { useState } from 'react';

interface CreatePostScreenProps {
  onBack: () => void;
}

const CreatePostScreen = ({ onBack }: CreatePostScreenProps) => {
  const [postText, setPostText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePost = () => {
    console.log('Creating post:', { text: postText, image: selectedImage });
    onBack();
  };

  return (
    <div className="lg:p-6 md:p-4 p-6 pt-12 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="p-2 rounded-full bg-white/70 backdrop-blur-md hover:bg-white transition-colors">
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <h1 className="text-xl font-semibold text-gray-800">Create Post</h1>
        <button 
          onClick={handlePost}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all disabled:opacity-50"
          disabled={!postText.trim() && !selectedImage}
        >
          Share
        </button>
      </div>

      {/* User Info */}
      <div className="flex items-center mb-6">
        <img
          src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150"
          alt="Your profile"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="ml-3">
          <h3 className="font-semibold text-gray-800">Sophia Maria</h3>
          <p className="text-sm text-gray-600">Share with VSocial community</p>
        </div>
      </div>

      {/* Post Content */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 mb-6">
        <textarea
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
          placeholder="What's on your mind? Share your thoughts with the community..."
          className="w-full bg-transparent resize-none outline-none text-gray-800 placeholder-gray-500 min-h-[150px] text-lg"
        />
        
        {selectedImage && (
          <div className="mt-6 relative">
            <img
              src={selectedImage}
              alt="Selected"
              className="w-full h-64 lg:h-80 object-cover rounded-2xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 bg-black/50 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-black/70 transition-colors"
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <label className="bg-white/70 backdrop-blur-md rounded-2xl p-4 flex items-center justify-center space-x-2 cursor-pointer hover:bg-white/80 transition-colors group">
          <Camera size={20} className="text-purple-600 group-hover:scale-110 transition-transform" />
          <span className="text-sm font-medium text-gray-700">Photo</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>
        
        <button className="bg-white/70 backdrop-blur-md rounded-2xl p-4 flex items-center justify-center space-x-2 hover:bg-white/80 transition-colors group">
          <MapPin size={20} className="text-green-600 group-hover:scale-110 transition-transform" />
          <span className="text-sm font-medium text-gray-700">Location</span>
        </button>
        
        <button className="bg-white/70 backdrop-blur-md rounded-2xl p-4 flex items-center justify-center space-x-2 hover:bg-white/80 transition-colors group">
          <Users size={20} className="text-blue-600 group-hover:scale-110 transition-transform" />
          <span className="text-sm font-medium text-gray-700">Tag</span>
        </button>
      </div>

      {/* Community Guidelines */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6">
        <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
          <Smile className="mr-2 text-purple-600" size={20} />
          VSocial Community Guidelines
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          Let's keep our community safe and inclusive. Be respectful, authentic, and supportive of all community members. Share content that inspires and uplifts others.
        </p>
      </div>

      {/* Quick Actions - Desktop Only */}
      <div className="hidden lg:block mt-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-white/70 backdrop-blur-md rounded-2xl p-4 text-left hover:bg-white/80 transition-colors">
            <ImageIcon className="text-purple-600 mb-2" size={24} />
            <h4 className="font-medium text-gray-800">Create Photo Post</h4>
            <p className="text-sm text-gray-600">Share a moment with images</p>
          </button>
          <button className="bg-white/70 backdrop-blur-md rounded-2xl p-4 text-left hover:bg-white/80 transition-colors">
            <Users className="text-blue-600 mb-2" size={24} />
            <h4 className="font-medium text-gray-800">Tag Friends</h4>
            <p className="text-sm text-gray-600">Mention community members</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatePostScreen;
