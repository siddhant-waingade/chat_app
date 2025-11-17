import { useEffect } from "react";
import { useRef } from "react";
import { useState } from "react";

function useWebSocket(url:string) {
  const [messages, setMessage] = useState<any[]>([]);
  const socketRef = useRef<WebSocket>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const ws = new WebSocket(url);
    socketRef.current = ws;

    ws.onopen = () => {
      setIsConnected(true);
      console.log("Connected to Ws");
    };

    ws.onmessage = (event) => {
      setMessage((prev) => [...prev, event.data]);
    };

    ws.onclose = () => {
      setIsConnected(false);
      console.log("Ws Disconnected");
    };
    return () => ws.close();
  }, [url]);

  const sendMessage = (msg: any) => {
    if (socketRef.current && msg.trim()) {
      socketRef.current.send(msg);
    }
  };

  return { messages, sendMessage, isConnected };
}

export default useWebSocket;
