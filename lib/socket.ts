export const clientId = Math.random().toString(36).substring(2);

let socket: WebSocket | null = null;

export const connectSocket = () => {
  if (!socket) {
    socket = new WebSocket("ws://localhost:8080/ws");

    socket.onopen = () => {
      console.log("Connected to WebSocket");
    };

    socket.onclose = () => {
      console.log("Disconnected");
      socket = null;
    };
  }
  return socket;
};

export const getSocket = () => socket;