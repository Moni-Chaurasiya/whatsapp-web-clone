# WhatsApp Web Clone (Backend + Frontend)

This repository contains a complete, GitHub-ready WhatsApp Web–like clone:
- Backend: Node.js + Express + MongoDB (Mongoose) + Socket.IO
- Frontend: React (Vite) with a responsive WhatsApp-style UI

## Quick start

### Backend
1. Copy `.env.example` to `.env` and set `MONGODB_URI`.
2. Install and run:
   ```
   cd backend
   npm install
   npm run dev
   ```
3. To process sample webhook payload JSON files:
   - Place JSON files into `backend/payloads/`
   - Run:
     ```
     npm run process-payloads
     ```

### Frontend
```
cd frontend
npm install
npm run dev
```

## API
- `GET /api/chats` — list chats grouped by `wa_id` with last message
- `GET /api/chats/:wa_id/messages` — messages of a chat
- `POST /api/chats/:wa_id/messages` — send/save a message (stored only)

## Deployment
- Frontend: Vercel (set `VITE_API_URL` to your backend root like `https://your-backend.onrender.com/api`)
- Backend: Render/Heroku (set `MONGODB_URI`, `CLIENT_URL`, and `PORT`)

## Notes
- This is a simulation: no real WhatsApp messages are sent.
- Socket.IO is included to demonstrate real-time updates. If your host doesn't support sockets, you can remove the socket code and rely on client polling.
