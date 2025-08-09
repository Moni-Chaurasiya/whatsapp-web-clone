require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Message = require('./models/Message');

const MONGODB_URI = process.env.MONGODB_URI;
const PAYLOADS_DIR = path.join(__dirname, '..', 'payloads');

async function connectDB() {
  await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB');
}

function parseMessageFromPayload(payload) {
  const result = [];
  if (payload.messages) {
    for (const m of payload.messages) {
      const msg = {
        message_id: m.id || m.message_id || (m.mid ? m.mid : `gen_${Date.now()}`),
        wa_id: m.from || m.to || payload.contacts?.[0]?.wa_id || 'unknown',
        from_me: !!m.from_me || false,
        text: (m.text && (m.text.body || m.text)) || (m.message && m.message.text) || '',
        timestamp: m.timestamp ? new Date(Number(m.timestamp)*1000) : new Date(),
        status: 'sent',
        meta_msg_id: m.meta_msg_id || null,
        raw: m
      };
      result.push(msg);
    }
  }
  if (payload.statuses) {
    for (const s of payload.statuses) {
      result.push({
        status_update: true,
        status: s.status,
        message_id: s.id || s.message_id || s.meta_msg_id,
        meta_msg_id: s.meta_msg_id || null,
        wa_id: s.recipient_id || s.recipient || 'unknown',
        timestamp: s.timestamp ? new Date(Number(s.timestamp)*1000) : new Date()
      });
    }
  }
  return result;
}

async function processFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const payload = JSON.parse(raw);
  const items = parseMessageFromPayload(payload);
  for (const item of items) {
    if (item.status_update) {
      const query = { $or: [{ message_id: item.message_id }, { meta_msg_id: item.meta_msg_id }] };
      const update = { status: item.status };
      const res = await Message.findOneAndUpdate(query, update, { new: true });
      if (res) {
        console.log(`Updated message ${res.message_id} -> ${item.status}`);
      } else {
        console.log(`No matching message to update for id ${item.message_id}.`);
      }
    } else {
      const doc = {
        message_id: item.message_id,
        wa_id: item.wa_id,
        from_me: item.from_me,
        text: item.text,
        timestamp: item.timestamp,
        status: item.status,
        meta_msg_id: item.meta_msg_id,
        raw: item.raw
      };
      try {
        const m = new Message(doc);
        await m.save();
        console.log(`Inserted message ${m.message_id} for ${m.wa_id}`);
      } catch (err) {
        if (err.code === 11000) {
          console.log(`Duplicate message ${doc.message_id}, skipped`);
        } else {
          console.error('Insert error', err.message);
        }
      }
    }
  }
}

async function main() {
  if (!MONGODB_URI) {
    console.error('Set MONGODB_URI in environment');
    process.exit(1);
  }
  await connectDB();
  const files = fs.readdirSync(PAYLOADS_DIR).filter(f => f.endsWith('.json'));
  for (const f of files) {
    const fp = path.join(PAYLOADS_DIR, f);
    console.log('Processing', fp);
    try {
      await processFile(fp);
    } catch (err) {
      console.error('File error', f, err.message);
    }
  }
  console.log('Done processing payloads');
  process.exit(0);
}

if (require.main === module) {
  main();
}
