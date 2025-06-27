
import { Search, Plus, Phone, Video, Info } from 'lucide-react';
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
      <div className="flex flex-col h-screen bg-gradient-to-br from-blue-200 via-purple-100 to-pink-100">
        {/* Chat Header */}
        <div className="bg-white/80 backdrop-blur-md p-4 pt-12 flex items-center justify-between border-b border-gray-200">
          <div className="flex items-center">
            <button 
              onClick={() => setSelectedChat(null)}
              className="mr-3 text-gray-600 hover:text-gray-800"
            >
              ←
            </button>
            <img
              src={selectedChatData?.avatar}
              alt={selectedChatData?.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="ml-3">
              <h3 className="font-semibold text-gray-800">{selectedChatData?.name}</h3>
              <p className="text-xs text-gray-500">
                {selectedChatData?.online ? 'Online' : 'Last seen 2h ago'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="p-2 rounded-full bg-white/70 hover:bg-white/90 transition-colors">
              <Phone size={18} className="text-gray-600" />
            </button>
            <button className="p-2 rounded-full bg-white/70 hover:bg-white/90 transition-colors">
              <Video size={18} className="text-gray-600" />
            </button>
            <button className="p-2 rounded-full bg-white/70 hover:bg-white/90 transition-colors">
              <Info size={18} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl ${
                  message.isMe
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : 'bg-white/80 backdrop-blur-md text-gray-800'
                }`}
              >
                <p className="text-sm">{message.message}</p>
                <p className={`text-xs mt-1 ${message.isMe ? 'text-white/70' : 'text-gray-500'}`}>
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 bg-white/80 backdrop-blur-md border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-gray-100 rounded-full px-4 py-3 outline-none focus:bg-white focus:ring-2 focus:ring-purple-200"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              onClick={handleSendMessage}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full px-6 py-3 font-medium hover:shadow-lg transition-shadow"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 pt-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Messages</h1>
        <button className="p-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg transition-shadow">
          <Plus size={20} />
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search conversations..."
          className="w-full bg-white/70 backdrop-blur-md rounded-full pl-12 pr-4 py-3 outline-none focus:bg-white focus:ring-2 focus:ring-purple-200"
        />
      </div>

      {/* Active Status */}
      <div className="flex space-x-4 mb-6 overflow-x-auto pb-2">
        <div className="flex flex-col items-center flex-shrink-0">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-200 to-pink-200 p-0.5 flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
              <Plus size={24} className="text-purple-500" />
            </div>
          </div>
          <span className="text-xs text-gray-600 mt-1">Your Story</span>
        </div>
        {conversations.filter(conv => conv.online).map((person) => (
          <div key={person.id} className="flex flex-col items-center flex-shrink-0">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-blue-400 p-0.5">
                <img
                  src={person.avatar}
                  alt={person.name}
                  className="w-full h-full rounded-full object-cover border-2 border-white"
                />
              </div>
              <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <span className="text-xs text-gray-600 mt-1">{person.name.split(' ')[0]}</span>
          </div>
        ))}
      </div>

      {/* Conversations */}
      <div className="space-y-3">
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            onClick={() => setSelectedChat(conversation.id)}
            className="bg-white/70 backdrop-blur-md rounded-2xl p-4 flex items-center space-x-3 hover:bg-white/80 transition-colors cursor-pointer"
          >
            <div className="relative">
              <img
                src={conversation.avatar}
                alt={conversation.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              {conversation.online && (
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-800 flex items-center">
                  {conversation.name}
                  {conversation.isGroup && (
                    <span className="ml-2 text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">
                      Group
                    </span>
                  )}
                </h3>
                <span className="text-xs text-gray-500">{conversation.time}</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                {conversation.unread > 0 && (
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full px-2 py-1 ml-2">
                    {conversation.unread}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 text-white">
        <h3 className="font-bold text-lg mb-2">Community Chat Rooms</h3>
        <p className="text-sm opacity-90 mb-4">
          Join topic-based chat rooms to connect with people who share your interests and experiences.
        </p>
        <div className="flex space-x-2">
          <button className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/30 transition-colors">
            Mental Health
          </button>
          <button className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/30 transition-colors">
            Dating & Relationships
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessageScreen;
