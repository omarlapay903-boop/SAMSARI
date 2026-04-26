"use client";

import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";

export function useSocket(roomId?: string) {
  const socketRef = useRef<Socket | null>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3001");
    socketRef.current = socket;

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    if (roomId) {
      socket.emit("join-room", roomId);
    }

    return () => {
      socket.disconnect();
    };
  }, [roomId]);

  const sendMessage = (message: any) => {
    if (socketRef.current && roomId) {
      socketRef.current.emit("send-message", { roomId, message });
    }
  };

  return { socket: socketRef.current, connected, sendMessage };
}

