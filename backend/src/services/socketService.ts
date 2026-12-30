// File: backend/src/services/socketService.ts
import { Server } from 'socket.io';
import { Server as HttpServer } from 'http';

export const initSocket = (server: HttpServer) => {
  const io = new Server(server, {
    cors: { origin: "*", methods: ["GET", "POST"] }
  });

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Join a specific pair-programming session
    socket.on('join-session', (sessionId: string) => {
      socket.join(sessionId);
      console.log(`User ${socket.id} joined session ${sessionId}`);
    });

    // Broadcast code changes to others in the room
    socket.on('code-change', ({ sessionId, code }) => {
      socket.to(sessionId).emit('receive-code', code);
    });

    // Sync cursor position (for better UX)
    socket.on('cursor-move', ({ sessionId, cursor }) => {
      socket.to(sessionId).emit('receive-cursor', { userId: socket.id, cursor });
    });

    socket.on('disconnect', () => {
      console.log('User disconnected');
    });
  });

  return io;
};
