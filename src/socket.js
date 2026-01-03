import { io } from "socket.io-client";

export const socket = io(
  "https://autogenous-indented-shila.ngrok-free.dev/", // 🔴 HTTPS ngrok URL
  {
    path: "/socket.io",
    transports: ["websocket", "polling"], // allow fallback
    secure: true,
    withCredentials: true
  }
);
