import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  timeout: 10000
});

export async function fetchChats() {
  const res = await API.get('/chats');
  return res.data;
}

export async function fetchMessages(wa_id) {
  const res = await API.get(`/chats/${wa_id}/messages`);
  return res.data;
}

export async function sendMessage(wa_id, text) {
  const res = await API.post(`/chats/${wa_id}/messages`, { text, from_me: true });
  return res.data;
}
