import { io } from 'socket.io-client';

export const socket = io("https://autogenous-indented-shila.ngrok-free.dev/", {
  transports: ["websocket"],
  upgrade: false,          // 🔴 THIS IS CRITICAL
  forceNew: true           // prevents cached connections
});
