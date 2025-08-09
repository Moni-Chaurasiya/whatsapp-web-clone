import React, { useState } from 'react';

export default function SendMessageBox({ onSend }) {
  const [text, setText] = useState('');
  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  }
  return (
    <form className="send-box" onSubmit={submit}>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Type a message" />
      <button type="submit">Send</button>
    </form>
  );
}
