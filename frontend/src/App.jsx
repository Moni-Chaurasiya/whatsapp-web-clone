import React, { useEffect, useState, useRef } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import { fetchChats } from './api/api';
import io from 'socket.io-client';

export default function App() {
  const [chats, setChats] = useState([]);
  const [active, setActive] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    async function load() {
      const data = await fetchChats();
      setChats(data);
      if (data.length && !active) setActive(data[0].lastMessage.wa_id);
    }
    load();

    const URL = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api','') : 'http://localhost:4000';
    const socket = io(URL);
    socketRef.current = socket;
    socket.on('new_message', (msg) => {
      fetchChats().then(setChats);
    });
    return () => socket.disconnect();
  }, []);

  return (
    <div className="app">
      <Sidebar chats={chats} active={active} setActive={setActive} />
      <ChatWindow wa_id={active} socket={socketRef.current} />
    </div>
  );
}
