import React, { useEffect, useState } from 'react';
import { fetchMessages, sendMessage } from '../api/api';
import MessageBubble from './MessageBubble';
import SendMessageBox from './SendMessageBox';

export default function ChatWindow({ wa_id, socket }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!wa_id) return;
    load();
    if (socket) {
      socket.emit('join', wa_id);
      socket.on('new_message', (msg) => {
        if (msg.wa_id === wa_id) {
          setMessages(prev => [...prev, msg]);
        }
      });
    }
    return () => {
      if (socket) socket.emit('leave', wa_id);
    };
  }, [wa_id, socket]);

  async function load() {
    const data = await fetchMessages(wa_id);
    setMessages(data);
  }

  async function onSend(text) {
    const created = await sendMessage(wa_id, text);
    setMessages(prev => [...prev, created]);
  }

  if (!wa_id) return <div className="chat-window empty">Select a chat</div>;

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="title">{wa_id}</div>
      </div>
      <div className="messages">
        {messages.map(m => <MessageBubble key={m.message_id} m={m} />)}
      </div>
      <SendMessageBox onSend={onSend} />
    </div>
  );
}
