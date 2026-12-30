// File: frontend/src/hooks/useCollab.ts
import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

export const useCollab = (sessionId: string, onCodeReceived: (code: string) => void) => {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Initialize connection to the backend
    socketRef.current = io(process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000');

    socketRef.current.emit('join-session', sessionId);

    socketRef.current.on('receive-code', (code: string) => {
      onCodeReceived(code);
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, [sessionId]);

  const emitCodeChange = (code: string) => {
    socketRef.current?.emit('code-change', { sessionId, code });
  };

  return { emitCodeChange };
};
