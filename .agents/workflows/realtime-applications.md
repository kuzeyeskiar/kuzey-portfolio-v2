---
description: Real-time Applications - WebSocket, Server-Sent Events, live dashboard ve chat uygulamaları
---

# Real-time Applications

WebSocket ve SSE ile real-time web uygulamaları oluşturma workflow'u.

## Adımlar

### 1. Teknoloji Seçimi
- **WebSocket**: İki yönlü iletişim (chat, gaming, collaboration)
- **Server-Sent Events (SSE)**: Tek yönlü server→client (notifications, live feeds)
- **Socket.io**: WebSocket abstraction + fallback
- **Pusher/Ably**: Managed real-time service

### 2. Socket.io Kurulumu
// turbo
```bash
npm install socket.io socket.io-client
```

### 3. Server Setup
```javascript
const { Server } = require('socket.io');
const io = new Server(httpServer, {
  cors: { origin: process.env.CLIENT_URL, methods: ['GET', 'POST'] },
  pingTimeout: 60000,
  pingInterval: 25000,
});

// Authentication middleware
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = user;
    next();
  } catch {
    next(new Error('Authentication error'));
  }
});

// Connection handling
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.user.id}`);
  
  // Join user's room
  socket.join(`user:${socket.user.id}`);
  
  // Chat
  socket.on('chat:message', async (data) => {
    const message = await saveMessage(data);
    io.to(`room:${data.roomId}`).emit('chat:message', message);
  });
  
  socket.on('chat:typing', (data) => {
    socket.to(`room:${data.roomId}`).emit('chat:typing', {
      userId: socket.user.id,
      username: socket.user.name,
    });
  });
  
  // Presence
  socket.on('disconnect', () => {
    io.emit('user:offline', { userId: socket.user.id });
  });
});

// Rooms
io.on('connection', (socket) => {
  socket.on('room:join', (roomId) => {
    socket.join(`room:${roomId}`);
    socket.to(`room:${roomId}`).emit('room:user-joined', socket.user);
  });
  
  socket.on('room:leave', (roomId) => {
    socket.leave(`room:${roomId}`);
    socket.to(`room:${roomId}`).emit('room:user-left', socket.user);
  });
});
```

### 4. Client Setup
```typescript
import { io, Socket } from 'socket.io-client';

const socket: Socket = io(process.env.NEXT_PUBLIC_WS_URL, {
  auth: { token: getAuthToken() },
  autoConnect: false,
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionAttempts: 5,
});

// React hook
function useSocket() {
  const [isConnected, setIsConnected] = useState(false);
  
  useEffect(() => {
    socket.connect();
    
    socket.on('connect', () => setIsConnected(true));
    socket.on('disconnect', () => setIsConnected(false));
    
    return () => { socket.disconnect(); };
  }, []);
  
  return { socket, isConnected };
}

// Chat hook
function useChat(roomId: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const { socket } = useSocket();
  
  useEffect(() => {
    socket.emit('room:join', roomId);
    
    socket.on('chat:message', (message) => {
      setMessages(prev => [...prev, message]);
    });
    
    return () => {
      socket.emit('room:leave', roomId);
      socket.off('chat:message');
    };
  }, [roomId]);
  
  const sendMessage = (content: string) => {
    socket.emit('chat:message', { roomId, content });
  };
  
  return { messages, sendMessage };
}
```

### 5. Server-Sent Events (SSE)
```typescript
// Server
app.get('/api/events', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
  });
  
  const sendEvent = (type: string, data: any) => {
    res.write(`event: ${type}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };
  
  // Send heartbeat
  const heartbeat = setInterval(() => sendEvent('ping', {}), 30000);
  
  // Listen for events
  eventEmitter.on('notification', (data) => sendEvent('notification', data));
  
  req.on('close', () => {
    clearInterval(heartbeat);
    eventEmitter.removeListener('notification', sendEvent);
  });
});

// Client
const eventSource = new EventSource('/api/events');
eventSource.addEventListener('notification', (event) => {
  const data = JSON.parse(event.data);
  showNotification(data);
});
```

### 6. Live Dashboard
```typescript
// Real-time metrics
function LiveDashboard() {
  const [metrics, setMetrics] = useState<Metrics>({});
  
  useEffect(() => {
    const es = new EventSource('/api/metrics/stream');
    es.onmessage = (event) => {
      setMetrics(JSON.parse(event.data));
    };
    return () => es.close();
  }, []);
  
  return (
    <div className="dashboard-grid">
      <StatCard label="Active Users" value={metrics.activeUsers} live />
      <StatCard label="Revenue Today" value={metrics.revenue} prefix="₺" />
      <LineChart data={metrics.timeSeries} live />
    </div>
  );
}
```

### 7. Collaborative Editing
```javascript
// CRDT-based collaboration (Yjs)
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';

const ydoc = new Y.Doc();
const provider = new WebsocketProvider('ws://localhost:1234', 'document-1', ydoc);
const ytext = ydoc.getText('content');

// Awareness (cursor positions, user presence)
const awareness = provider.awareness;
awareness.setLocalState({
  user: { name: 'Kullanıcı', color: '#6366f1' },
  cursor: { line: 10, column: 5 },
});
```

### 8. Scaling
- Horizontal scaling → Redis adapter for Socket.io
- Sticky sessions (load balancer)
- Message queue (RabbitMQ/Redis Pub/Sub)
- Connection pooling
- Rate limiting per socket
