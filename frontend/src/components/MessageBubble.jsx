import React from 'react';

export default function MessageBubble({ m }) {
  const isMe = m.from_me;
  return (
    <div className={`message-row ${isMe ? 'me' : 'them'}`}>
      <div className="bubble">
        <div className="text">{m.text}</div>
        <div className="meta">
          <span className="time">{new Date(m.timestamp).toLocaleString()}</span>
          <span className="status">{m.status}</span>
        </div>
      </div>
    </div>
  );
}
