import React from 'react';

export default function Sidebar({ chats, active, setActive }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">WhatsApp Clone</div>
      <div className="chat-list">
        {chats.map(c => {
          const last = c.lastMessage;
          return (
            <div key={c._id} className={`chat-item ${active === last.wa_id ? 'active' : ''}`} onClick={() => setActive(last.wa_id)}>
              <div className="chat-left">
                <div className="avatar">{(last.wa_id || 'U').slice(-2)}</div>
              </div>
              <div className="chat-center">
                <div className="chat-name">{last.wa_id}</div>
                <div className="chat-last">{last.text ? last.text.slice(0,40) : 'Media/Status'}</div>
              </div>
              <div className="chat-right">
                <div className="time">{last.timestamp ? new Date(last.timestamp).toLocaleString() : ''}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
