import React, { useState } from 'react';
import { MdSend, MdAttachFile, MdSearch, MdMoreVert, MdPhone, MdVideocam } from 'react-icons/md';
import Avatar from '../components/Common/Avatar';
import Button from '../components/Common/Button';
import './Messages.css';

const Messages = () => {
  const [activeChat, setActiveChat] = useState(1);
  const [messageText, setMessageText] = useState('');

  const chats = [
    { id: 1, name: 'Alice Smith', unread: 2, time: '10:30 AM', preview: 'Did you review the PR?' },
    { id: 2, name: 'Frontend Team', unread: 0, time: 'Yesterday', preview: 'Great work everyone!' },
    { id: 3, name: 'Bob Jones', unread: 0, time: 'Mon', preview: 'Can we schedule a call?' },
  ];

  const messages = [
    { id: 1, sender: 'Alice', time: '10:15 AM', text: 'Hey, how is the project going?', isMe: false },
    { id: 2, sender: 'Me', time: '10:20 AM', text: 'It\'s going well! Just finishing up the Tasks module.', isMe: true },
    { id: 3, sender: 'Alice', time: '10:30 AM', text: 'Did you review the PR?', isMe: false },
  ];

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Messages</h1>
          <p className="page-subtitle">Communicate with your team</p>
        </div>
      </div>

      <div className="messages-container glass">
        <div className="messages-sidebar">
          <div className="messages-search">
            <MdSearch className="search-icon" />
            <input type="text" placeholder="Search chats..." />
          </div>
          <div className="chat-list">
            {chats.map(chat => (
              <div 
                key={chat.id} 
                className={`chat-item ${activeChat === chat.id ? 'active' : ''}`}
                onClick={() => setActiveChat(chat.id)}
              >
                <Avatar firstName={chat.name.split(' ')[0]} lastName={chat.name.split(' ')[1] || ''} size="md" />
                <div className="chat-item-info">
                  <div className="chat-item-header">
                    <h4>{chat.name}</h4>
                    <span className="time">{chat.time}</span>
                  </div>
                  <p className="preview">{chat.preview}</p>
                </div>
                {chat.unread > 0 && <div className="unread-badge">{chat.unread}</div>}
              </div>
            ))}
          </div>
        </div>

        <div className="messages-main">
          <div className="chat-header">
            <div className="chat-header-info">
              <Avatar firstName="Alice" lastName="Smith" size="md" />
              <div>
                <h3>Alice Smith</h3>
                <span className="status online">Online</span>
              </div>
            </div>
            <div className="chat-header-actions">
              <button className="icon-btn"><MdPhone /></button>
              <button className="icon-btn"><MdVideocam /></button>
              <button className="icon-btn"><MdMoreVert /></button>
            </div>
          </div>

          <div className="chat-history">
            {messages.map(msg => (
              <div key={msg.id} className={`message-wrapper ${msg.isMe ? 'sent' : 'received'}`}>
                {!msg.isMe && <Avatar firstName={msg.sender} size="sm" />}
                <div className="message-content">
                  <div className="message-bubble">
                    <p>{msg.text}</p>
                  </div>
                  <span className="message-time">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="chat-input-area">
            <button className="icon-btn attach-btn"><MdAttachFile /></button>
            <input 
              type="text" 
              placeholder="Type a message..." 
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && setMessageText('')}
            />
            <Button variant="primary" icon={<MdSend />} onClick={() => setMessageText('')}>Send</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
