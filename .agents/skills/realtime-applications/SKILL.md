---
name: realtime-applications
description: WebSocket, Server-Sent Events, live dashboard ve chat uygulamalarÄ±
---

# Real-time Applications Skill

## WebSocket (Socket.io)

### Server
```typescript
import { Server } from 'socket.io';
import { createServer } from 'http';

const httpServer = createServer();
const io = new Server(httpServer, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  console.log('Connected:', socket.id);

  socket.on('join-room', (roomId: string) => { socket.join(roomId); });
  socket.on('chat-message', (data: { room: string; message: string; user: string }) => {
    io.to(data.room).emit('new-message', { ...data, timestamp: Date.now() });
  });
  socket.on('typing', (data) => { socket.to(data.room).emit('user-typing', data.user); });
  socket.on('disconnect', () => { console.log('Disconnected:', socket.id); });
});

httpServer.listen(3001);
```

### Client
```typescript
import { io } from 'socket.io-client';

const socket = io('http://localhost:3001');

socket.emit('join-room', 'room-1');
socket.emit('chat-message', { room: 'room-1', message: 'Merhaba!', user: 'Kuzey' });
socket.on('new-message', (data) => { appendMessage(data); });
socket.on('user-typing', (user) => { showTypingIndicator(user); });
```

## Server-Sent Events (SSE)
```typescript
// Server (Next.js API Route)
export async function GET() {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      const interval = setInterval(() => {
        const data = JSON.stringify({ time: new Date().toISOString(), value: Math.random() * 100 });
        controller.enqueue(encoder.encode('data: ' + data + '\n\n'));
      }, 1000);
      return () => clearInterval(interval);
    },
  });
  return new Response(stream, { headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' } });
}

// Client
const es = new EventSource('/api/stream');
es.onmessage = (e) => { const data = JSON.parse(e.data); updateDashboard(data); };
es.onerror = () => { es.close(); setTimeout(() => reconnect(), 3000); };
```

## Live Dashboard Pattern
```typescript
function useLiveData(url: string, interval = 5000) {
  const [data, setData] = useState(null);
  useEffect(() => {
    const fetch = async () => { const res = await fetch(url); setData(await res.json()); };
    fetchData();
    const timer = setInterval(fetchData, interval);
    return () => clearInterval(timer);
  }, [url, interval]);
  return data;
}
```

## Referanslar
- [Socket.io](https://socket.io/docs/v4/)
- [MDN WebSockets](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
- [MDN Server-Sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)
