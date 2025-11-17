import { useEffect, useState } from "react";

export default function Chat() {
  const [socket, setSocket] = useState<WebSocket>();
  const [input, setInput] = useState("");
  const [message, setMessage] = useState<any>([]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    setSocket(ws);

    ws.onmessage = (event) => {
      setMessage((prev: any) => [...prev, event.data]);
    };

    ws.onopen = () => console.log("connected to ws");
    ws.onclose = () => console.log("ws disconnected ");

    return () => ws.close();
  }, []);

  const sendMessage = () => {
    if (socket && input.trim() !== "") {
      socket.send(input);
      setInput("");
    }
  };
  return (
    <div>
      <div className="flex gap-2">
        <input
          className="bg-gray-500 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-700 "
          type="text"
          placeholder="Type a message"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded"
          onClick={sendMessage}
        >
          Send Message
        </button>
      </div>
      <div className="h-80 overflow-y-auto bg-gray-500 rounded-md p-3 mt-4 mb-4 flex flex-col gap-2">
        {message.map((msg: any, i: any) => (
          <div
            key={i}
            className="bg-gray-800 py-2 px-3 rounded-md max-w-[85%]"
          >
            {msg}
          </div>
        ))}
      </div>
    </div>
  );
}
