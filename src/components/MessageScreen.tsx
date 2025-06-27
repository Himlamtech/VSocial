
import { ArrowLeft, Phone, Video, Send } from 'lucide-react';
import { useState } from 'react';

const MessageScreen = () => {
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi Maria! How are you?", time: "10:31", sent: false },
    { id: 2, text: "I'm fine. Thanks! How are you?", time: "10:35", sent: true },
    { id: 3, text: "I'm good, what are you doing?", time: "10:37", sent: false },
    { id: 4, text: "I'm reading now. About you?", time: "10:40", sent: true },
    { id: 5, text: "Just finished an amazing art project! Want to see it?", time: "10:42", sent: false }
  ]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newMsg = {
        id: messages.length + 1,
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sent: true
      };
      setMessages([...messages, newMsg]);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center">
          <button className="mr-4">
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <img
            src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150"
            alt="Jennifer Turner"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="ml-3">
            <h3 className="font-semibold text-gray-800">Jennifer Turner</h3>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-1"></div>
              <span className="text-xs text-gray-500">Online</span>
            </div>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <button className="p-2 rounded-full bg-purple-100">
            <Phone size={16} className="text-purple-600" />
          </button>
          <button className="p-2 rounded-full bg-purple-100">
            <Video size={16} className="text-purple-600" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 px-6 py-4 space-y-4 overflow-y-auto">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sent ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs px-4 py-3 rounded-2xl ${
              message.sent 
                ? 'bg-gradient-to-r from-purple-400 to-pink-400 text-white' 
                : 'bg-white/70 backdrop-blur-md text-gray-800'
            }`}>
              <p className="text-sm">{message.text}</p>
              <p className={`text-xs mt-1 ${message.sent ? 'text-purple-100' : 'text-gray-500'}`}>
                {message.time}
              </p>
            </div>
          </div>
        ))}
        
        <div className="text-center">
          <span className="text-xs text-gray-500">VSocial connects our community</span>
        </div>
      </div>

      {/* Message Input */}
      <div className="bg-white/80 backdrop-blur-md px-6 py-4 border-t border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="flex space-x-2">
            <button className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
              <span className="text-purple-600 text-sm">📷</span>
            </button>
            <button className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
              <span className="text-purple-600 text-sm">📁</span>
            </button>
            <button className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
              <span className="text-purple-600 text-sm">🎵</span>
            </button>
          </div>
          
          <div className="flex-1 flex items-center bg-gray-100 rounded-full px-4 py-2">
            <input
              type="text"
              placeholder="Write a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-500 outline-none"
            />
          </div>
          
          <button 
            onClick={handleSendMessage}
            className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center"
          >
            <Send size={16} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessageScreen;
