
import { Search, Plus, Phone, Video, Info, Send, Smile, Paperclip } from 'lucide-react';
import { useState } from 'react';

const MessageScreen = () => {
  const [selectedChat, setSelectedChat] = useState<number | null>(null);
  const [messageInput, setMessageInput] = useState('');

  const conversations = [
    {
      id: 1,
      name: 'Maya Chen',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      lastMessage: 'Thanks for sharing that article! It was really helpful 💜',
      time: '2m',
      unread: 2,
      online: true
    },
    {
      id: 2,
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
      lastMessage: 'See you at the pride event tomorrow! 🌈',
      time: '15m',
      unread: 0,
      online: true
    },
    {
      id: 3,
      name: 'Rainbow Support Group',
      avatar: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=150',
      lastMessage: 'Jordan: Weekly check-in starts in 30 minutes',
      time: '1h',
      unread: 5,
      online: false,
      isGroup: true
    },
    {
      id: 4,
      name: 'Taylor Brooks',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      lastMessage: 'How did the interview go? Fingers crossed! 🤞',
      time: '3h',
      unread: 1,
      online: false
    },
    {
      id: 5,
      name: 'Jordan Kim',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      lastMessage: 'That coffee shop you recommended is amazing!',
      time: '5h',
      unread: 0,
      online: false
    },
    {
      id: 6,
      name: 'Pride Planning Committee',
      avatar: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=150',
      lastMessage: 'Casey: Don\'t forget to bring the banner tomorrow',
      time: '1d',
      unread: 3,
      online: false,
      isGroup: true
    }
  ];

  const selectedChatData = conversations.find(conv => conv.id === selectedChat);

  const chatMessages = selectedChat === 1 ? [
    {
      id: 1,
      sender: 'Maya Chen',
      message: 'Hey! How was your day?',
      time: '2:30 PM',
      isMe: false
    },
    {
      id: 2,
      sender: 'You',
      message: 'It was good! Just finished reading that book you recommended',
      time: '2:32 PM',
      isMe: true
    },
    {
      id: 3,
      sender: 'Maya Chen',
      message: 'Oh amazing! What did you think of it?',
      time: '2:33 PM',
      isMe: false
    },
    {
      id: 4,
      sender: 'You',
      message: 'I loved it! The representation was so authentic and beautiful',
      time: '2:35 PM',
      isMe: true
    },
    {
      id: 5,
      sender: 'Maya Chen',
      message: 'Thanks for sharing that article! It was really helpful 💜',
      time: '2:38 PM',
      isMe: false
    }
  ] : [];

  const handleSendMessage = () => {
    if (messageInput.trim() && selectedChat) {
      console.log('Sending message:', messageInput, 'to chat:', selectedChat);
      setMessageInput('');
    }
  };

  if (selectedChat) {
    return (
      <div className="flex flex-col h-screen bg-gradient-to-br from-blue-200 via-purple-100 to-pink-100 animate-fade-in">
        {/* Cinematic background overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 via-pink-300/5 to-blue-300/10"></div>
        
        {/* Enhanced Chat Header */}
        <div className="relative z-10 bg-white/90 backdrop-blur-xl p-4 pt-12 flex items-center justify-between border-b border-white/50 shadow-lg">
          <div className="flex items-center animate-slide-in-left">
            <button 
              onClick={() => setSelectedChat(null)}
              className="mr-4 text-gray-600 hover:text-purple-600 p-2 rounded-full hover:bg-purple-50 transition-all duration-300 hover:scale-110"
            >
              ←
            </button>
            <div className="relative">
              <img
                src={selectedChatData?.avatar}
                alt={selectedChatData?.name}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-lg"
              />
              {selectedChatData?.online && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white animate-pulse"></div>
              )}
            </div>
            <div className="ml-4">
              <h3 className="font-bold text-gray-800 text-lg">{selectedChatData?.name}</h3>
              <p className="text-sm text-gray-500 flex items-center space-x-1">
                {selectedChatData?.online && <div className="w-2 h-2 bg-green-400 rounded-full"></div>}
                <span>{selectedChatData?.online ? 'Online now' : 'Last seen 2h ago'}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 animate-slide-in-right">
            {[
              { icon: Phone, color: 'from-green-500 to-emerald-500' },
              { icon: Video, color: 'from-blue-500 to-cyan-500' },
              { icon: Info, color: 'from-purple-500 to-pink-500' }
            ].map(({ icon: Icon, color }, index) => (
              <button 
                key={index}
                className={`p-3 rounded-full bg-gradient-to-r ${color} text-white hover:shadow-lg transition-all duration-300 hover:scale-110`}
              >
                <Icon size={18} />
              </button>
            ))}
          </div>
        </div>

        {/* Enhanced Messages */}
        <div className="relative z-10 flex-1 overflow-y-auto p-6 space-y-6">
          {chatMessages.map((message, index) => (
            <div
              key={message.id}
              className={`flex ${message.isMe ? 'justify-end' : 'justify-start'} animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`max-w-xs px-6 py-4 rounded-3xl shadow-lg transition-all duration-300 hover:scale-105 ${
                  message.isMe
                    ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white shadow-purple-200'
                    : 'bg-white/90 backdrop-blur-xl text-gray-800 border border-white/50'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.message}</p>
                <p className={`text-xs mt-2 ${message.isMe ? 'text-white/80' : 'text-gray-500'}`}>
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Message Input */}
        <div className="relative z-10 p-6 bg-white/90 backdrop-blur-xl border-t border-white/50">
          <div className="flex items-center space-x-4">
            <button className="p-3 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 text-purple-600 hover:from-purple-200 hover:to-pink-200 transition-all duration-300 hover:scale-110">
              <Paperclip size={18} />
            </button>
            <div className="flex-1 relative">
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Type a message..."
                className="w-full bg-gray-50 rounded-full px-6 py-4 outline-none focus:bg-white focus:ring-2 focus:ring-purple-200 transition-all duration-300 shadow-sm"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-full hover:bg-purple-50 transition-all duration-300">
                <Smile size={18} className="text-gray-400 hover:text-purple-500" />
              </button>
            </div>
            <button
              onClick={handleSendMessage}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full p-4 font-semibold hover:shadow-lg transition-all duration-300 hover:scale-110 disabled:opacity-50"
              disabled={!messageInput.trim()}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 pt-12 animate-fade-in">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between mb-8 animate-slide-in-right">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent">
            Messages
          </h1>
          <p className="text-sm text-gray-600 font-light">Stay connected with your community</p>
        </div>
        <button className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg transition-all duration-300 hover:scale-110 animate-floating">
          <Plus size={22} />
        </button>
      </div>

      {/* Enhanced Search Bar */}
      <div className="relative mb-8 animate-scale-in">
        <Search size={20} className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search conversations..."
          className="w-full bg-white/80 backdrop-blur-xl rounded-full pl-14 pr-6 py-4 outline-none focus:bg-white focus:ring-2 focus:ring-purple-200 shadow-lg border border-white/50 transition-all duration-300"
        />
      </div>

      {/* Enhanced Active Status */}
      <div className="flex space-x-5 mb-8 overflow-x-auto pb-3">
        <div className="flex flex-col items-center flex-shrink-0 group cursor-pointer">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200 p-1 flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg animate-glow">
            <div className="w-full h-full rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center">
              <Plus size={28} className="text-purple-500 transition-transform duration-300 group-hover:rotate-90" />
            </div>
          </div>
          <span className="text-xs text-gray-600 mt-2 font-medium">Your Story</span>
        </div>
        
        {conversations.filter(conv => conv.online).map((person, index) => (
          <div key={person.id} className="flex flex-col items-center flex-shrink-0 group cursor-pointer">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 via-blue-400 to-purple-400 p-1 transition-all duration-300 group-hover:scale-110 shadow-lg">
                <img
                  src={person.avatar}
                  alt={person.name}
                  className="w-full h-full rounded-full object-cover border-3 border-white"
                />
              </div>
              <div className="absolute bottom-1 right-1 w-5 h-5 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-3 border-white animate-pulse"></div>
            </div>
            <span className="text-xs text-gray-600 mt-2 font-medium">{person.name.split(' ')[0]}</span>
          </div>
        ))}
      </div>

      {/* Enhanced Conversations */}
      <div className="space-y-4">
        {conversations.map((conversation, index) => (
          <div
            key={conversation.id}
            onClick={() => setSelectedChat(conversation.id)}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-5 flex items-center space-x-4 hover:bg-white/90 transition-all duration-300 cursor-pointer shadow-lg border border-white/50 hover:shadow-xl hover:scale-[1.02] animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="relative">
              <img
                src={conversation.avatar}
                alt={conversation.name}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-white shadow-md"
              />
              {conversation.online && (
                <div className="absolute bottom-0 right-0 w-5 h-5 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-3 border-white animate-pulse"></div>
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-gray-800 flex items-center space-x-2">
                  <span>{conversation.name}</span>
                  {conversation.isGroup && (
                    <span className="text-xs bg-gradient-to-r from-purple-100 to-pink-100 text-purple-600 px-3 py-1 rounded-full font-semibold">
                      Group
                    </span>
                  )}
                </h3>
                <span className="text-xs text-gray-500 font-medium">{conversation.time}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600 truncate font-light leading-relaxed">{conversation.lastMessage}</p>
                {conversation.unread > 0 && (
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full px-3 py-1 ml-3 font-semibold animate-bounce-in">
                    {conversation.unread}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Community Chat Rooms */}
      <div className="mt-10 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 rounded-3xl p-8 text-white shadow-2xl animate-fade-in">
        <div className="relative">
          <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm"></div>
          <div className="relative">
            <h3 className="font-bold text-xl mb-3">🌈 Community Chat Rooms</h3>
            <p className="text-sm opacity-90 mb-6 leading-relaxed">
              Join topic-based chat rooms to connect with people who share your interests and experiences.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { name: 'Mental Health', emoji: '💙', members: '2.3k' },
                { name: 'Dating & Relationships', emoji: '💕', members: '1.8k' },
                { name: 'Career Support', emoji: '💼', members: '950' },
                { name: 'Art & Creativity', emoji: '🎨', members: '1.2k' }
              ].map((room, index) => (
                <button 
                  key={index}
                  className="bg-white/20 backdrop-blur-md text-white px-4 py-3 rounded-full text-sm font-semibold hover:bg-white/30 transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                >
                  <span>{room.emoji}</span>
                  <span>{room.name}</span>
                  <span className="text-xs opacity-80">({room.members})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageScreen;
