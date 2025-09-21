import React, { useState, useEffect, useRef } from 'react';
import { List, Input, Button, Mentions, Typography, Avatar } from 'antd';
import { SendOutlined, UserOutlined } from '@ant-design/icons';
import { useSocket } from '../../contexts/SocketContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';
import { formatDate, highlightMentions } from '../../utils/helpers';

const { TextArea } = Input;
const { Text } = Typography;

const CandidateNotes = ({ candidate }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const { socket } = useSocket();
  const { currentUser } = useAuth();
  const { addNotification } = useNotification();

  useEffect(() => {
    if (socket && candidate) {
      // Join the candidate room
      socket.emit('join-candidate-room', candidate._id);
      
      // Load existing messages
      socket.emit('get-messages', candidate._id, (existingMessages) => {
        setMessages(existingMessages);
        setLoading(false);
      });

      // Load users for mentions
      socket.emit('get-users', (userList) => {
        setUsers(userList);
      });

      // Listen for new messages
      socket.on('new-message', (message) => {
        setMessages(prev => [...prev, message]);
      });

      return () => {
        socket.off('new-message');
        socket.emit('leave-candidate-room', candidate._id);
      };
    }
  }, [socket, candidate]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = () => {
    if (newMessage.trim() && socket && candidate) {
      const messageData = {
        candidateId: candidate._id,
        content: newMessage,
        sender: currentUser._id,
        timestamp: new Date()
      };

      socket.emit('send-message', messageData, (message) => {
        // Check for mentions and trigger notifications
        const mentionRegex = /@(\w+)/g;
        let match;
        while ((match = mentionRegex.exec(newMessage)) !== null) {
          const mentionedUsername = match[1];
          const mentionedUser = users.find(u => u.name === mentionedUsername);
          if (mentionedUser && mentionedUser._id !== currentUser._id) {
            addNotification({
              userId: mentionedUser._id,
              candidateId: candidate._id,
              candidateName: candidate.name,
              message: newMessage,
              sender: currentUser.name,
              timestamp: new Date()
            });
          }
        }
        
        setNewMessage('');
      });
    }
  };

  const mentionOptions = users.map(user => ({
    value: user.name,
    key: user._id
  }));

  if (loading) {
    return <div className="text-center py-8">Loading messages...</div>;
  }

  return (
    <div className="h-96 flex flex-col">
      <div className="flex-1 overflow-y-auto mb-4 message-container">
        <List
          dataSource={messages}
          renderItem={item => (
            <List.Item className="!px-0 !py-2">
              <div className="flex items-start w-full">
                <Avatar 
                  icon={<UserOutlined />} 
                  size="small" 
                  className="mr-2 mt-1"
                />
                <div className="flex-1">
                  <div className="flex items-center">
                    <Text strong>{item.senderName}</Text>
                    <Text type="secondary" className="text-xs ml-2">
                      {formatDate(item.timestamp)}
                    </Text>
                  </div>
                  <div 
                    className="text-sm mt-1"
                    dangerouslySetInnerHTML={{ 
                      __html: highlightMentions(item.content)
                    }} 
                  />
                </div>
              </div>
            </List.Item>
          )}
        />
        <div ref={messagesEndRef} />
      </div>
      <div className="flex">
        <Mentions
          options={mentionOptions}
          value={newMessage}
          onChange={setNewMessage}
          placeholder="Type a message... @ to mention someone"
          className="flex-1 mr-2"
          rows={2}
          onPressEnter={handleSendMessage}
        />
        <Button 
          type="primary" 
          icon={<SendOutlined />} 
          onClick={handleSendMessage}
          disabled={!newMessage.trim()}
        >
          Send
        </Button>
      </div>
    </div>
  );
};

export default CandidateNotes;