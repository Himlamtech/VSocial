
const ProfileScreen = () => {
  const photos = [
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400',
    'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400',
    'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400',
    'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400'
  ];

  return (
    <div className="p-6 pt-12">
      {/* Profile Header */}
      <div className="text-center mb-6">
        <div className="relative mb-4">
          <img
            src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=300"
            alt="Sophia Maria"
            className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
          />
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-pink-400 rounded-full flex items-center justify-center shadow-lg transform rotate-12">
            <span className="text-white text-xs">📸</span>
          </div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-800 mb-1">Sophia Maria</h2>
        <p className="text-gray-600 text-sm mb-4">I love photography. It makes me feel close with nature.</p>
        
        {/* Stats */}
        <div className="flex justify-center space-x-8 mb-6">
          <div className="text-center">
            <div className="font-bold text-lg text-gray-800">43.5k</div>
            <div className="text-xs text-gray-500">Followers</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-lg text-gray-800">537</div>
            <div className="text-xs text-gray-500">Following</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 mb-6">
          <button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-full font-medium">
            Follow
          </button>
          <button className="flex-1 bg-white/70 backdrop-blur-md text-gray-700 py-3 px-6 rounded-full font-medium border border-gray-200">
            Message
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex justify-center mb-6">
        <div className="flex bg-white/50 backdrop-blur-md rounded-full p-1">
          <button className="px-6 py-2 rounded-full bg-white shadow-sm text-gray-800 font-medium">All</button>
          <button className="px-6 py-2 rounded-full text-gray-600">Photos</button>
          <button className="px-6 py-2 rounded-full text-gray-600">Videos</button>
        </div>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-3 gap-2">
        {photos.map((photo, index) => (
          <div key={index} className="aspect-square rounded-2xl overflow-hidden">
            <img
              src={photo}
              alt={`Photo ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfileScreen;
