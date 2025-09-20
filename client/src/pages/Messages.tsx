import React, { useState } from 'react';
import { Send, Hash, Plus, Search, Smile } from 'lucide-react';
import { useStore } from '../store/useStore.ts';

const channels = [
  { id: 'general', name: 'general', memberCount: 12 },
  { id: 'design', name: 'design', memberCount: 5 },
  { id: 'marketing-strategy', name: 'marketing-strategy', memberCount: 8 },
  { id: 'random', name: 'random', memberCount: 15 },
];

export default function Messages() {
  const { currentUser, users, messages, addMessage } = useStore();
  const [activeChannel, setActiveChannel] = useState('general');
  const [messageText, setMessageText] = useState('');
  const [showDirectMessages, setShowDirectMessages] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageText.trim()) {
      addMessage({
        user: currentUser,
        content: messageText,
        channel: activeChannel,
      });
      setMessageText('');
    }
  };

  const channelMessages = messages.filter(msg => msg.channel === activeChannel);
  const otherUsers = users.filter(user => user.id !== currentUser.id);

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
            <button className="p-1 hover:bg-gray-100 rounded">
              <Plus className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search messages..."
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Channels */}
          <div className="p-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Channels
            </h3>
            <div className="space-y-1">
              {channels.map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => setActiveChannel(channel.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm rounded-lg transition-colors ${
                    activeChannel === channel.id
                      ? 'bg-purple-100 text-purple-900'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Hash className="w-4 h-4 mr-2" />
                  {channel.name}
                  <span className="ml-auto text-xs text-gray-500">{channel.memberCount}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Direct Messages */}
          <div className="p-4 border-t border-gray-200">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Direct Messages
            </h3>
            <div className="space-y-1">
              {otherUsers.map((user) => (
                <button
                  key={user.id}
                  className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="relative mr-3">
                    <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full" />
                    {user.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  {user.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center">
            <Hash className="w-5 h-5 text-gray-600 mr-2" />
            <h1 className="text-xl font-semibold text-gray-900">{activeChannel}</h1>
            <span className="ml-2 text-sm text-gray-500">
              {channels.find(c => c.id === activeChannel)?.memberCount} members
            </span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {channelMessages.length === 0 ? (
            <div className="text-center py-8">
              <Hash className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Welcome to #{activeChannel}
              </h3>
              <p className="text-gray-600">
                This is the beginning of your conversation in #{activeChannel}.
              </p>
            </div>
          ) : (
            channelMessages.map((message) => (
              <div key={message.id} className="flex items-start space-x-3">
                <img
                  src={message.user.avatar}
                  alt={message.user.name}
                  className="w-8 h-8 rounded-full flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-sm font-semibold text-gray-900">
                      {message.user.name}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(message.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">{message.content}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 p-6">
          <form onSubmit={handleSendMessage} className="flex items-end space-x-3">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder={`Message #${activeChannel}`}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded"
                >
                  <Smile className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={!messageText.trim()}
              className="bg-gradient-to-r from-purple-600 to-teal-500 text-white px-4 py-3 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}