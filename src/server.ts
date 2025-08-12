import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import path from 'path';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, '../public')));

io.on('connection', (socket) => {
  console.log('🔌 New user connected');

  socket.on('join', (username: string) => {
    socket.data.username = username;
    io.emit('system-message', `${username} đã tham gia phòng chat`);
  });

  socket.on('chat-message', (message: string) => {
    io.emit('chat-message', {
      user: socket.data.username,
      message,
    });
  });

  socket.on('disconnect', () => {
    if (socket.data.username) {
      io.emit('system-message', `${socket.data.username} đã rời phòng`);
    }
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
