import React, { useState } from 'react';
import { Send, Search, MessageSquare, Phone, User, Clock } from 'lucide-react';
import { mockMessages } from '../data/mockData';

const CommunicationPanel: React.FC = () => {
  const [selectedClient, setSelectedClient] = useState<string>('Amit Sharma');
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Normalize mockMessages to the structure this component expects
  const normalized = mockMessages.map((m: any) => {
    const clientName = (m.clientName || m.sender || '').toString().trim() || 'Unknown';
    const message = (m.message || m.content || m.subject || '').toString();
    const timestamp = m.timestamp || new Date().toISOString();
    const isAgent = (m.sender || '').toString().trim() === 'Suresh';
    const read = typeof m.isRead === 'boolean' ? m.isRead : true;
    return {
      id: m.id || `${clientName}-${timestamp}`,
      clientName,
      message,
      timestamp,
      isAgent,
      read,
    };
  });

  // Group messages by client
  const messagesByClient = normalized.reduce((acc, message) => {
    if (!acc[message.clientName]) {
      acc[message.clientName] = [] as typeof normalized;
    }
    (acc[message.clientName] as typeof normalized).push(message);
    return acc;
  }, {} as Record<string, typeof normalized>);

  const clientList = Object.keys(messagesByClient).filter(Boolean);
  const filteredClients = clientList.filter(client =>
    client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentMessages = (messagesByClient[selectedClient?.trim?.() || selectedClient] as typeof normalized) || [];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    console.log('Sending message:', newMessage);
    setNewMessage('');
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden h-[600px] flex">
      {/* Client List Sidebar */}
      <div className="w-1/3 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Messages</h2>
          <div>
            <input
              type="text"
              placeholder="Search clients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {filteredClients.map((clientName) => {
            const lastMessage = (messagesByClient[clientName] as typeof normalized)[(messagesByClient[clientName] as typeof normalized).length - 1];
            const unreadCount = (messagesByClient[clientName] as typeof normalized).filter(msg => !msg.read && !msg.isAgent).length;
            
            return (
              <div
                key={clientName}
                onClick={() => setSelectedClient(clientName)}
                className={`p-4 cursor-pointer border-b border-gray-100 hover:bg-gray-50 ${
                  selectedClient === clientName ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <h3 className="font-medium text-gray-900 text-sm">{clientName}</h3>
                    <p className="text-xs text-gray-500 truncate max-w-[200px]">{lastMessage.message}</p>
                  </div>
                  {unreadCount > 0 && (
                    <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 truncate">
                  {lastMessage.isAgent ? 'You: ' : ''}{lastMessage.message}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {formatTime(lastMessage.timestamp)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedClient ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{selectedClient}</h3>
                  <p className="text-sm text-gray-500">Online</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {currentMessages.map((message) => (
                <div key={message.id} className={`flex ${message.isAgent ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xl px-4 py-2 rounded-lg shadow-sm ${message.isAgent ? 'bg-blue-50 text-gray-900 border border-blue-200' : 'bg-white text-gray-900 border border-gray-200'}`}>
                    <div className="flex items-center justify-between gap-4">
                      <div className="text-sm leading-5">{message.message}</div>
                      <div className="text-xs text-gray-500 whitespace-nowrap">{formatTime(message.timestamp)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
              <p className="text-gray-500">Choose a client from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunicationPanel;