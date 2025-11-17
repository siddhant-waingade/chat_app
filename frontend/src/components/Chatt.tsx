import { useState } from "react";
import useWebSocket from "../hooks/useWebsocket";

export default function Chatt() {
  const { messages, sendMessage, isConnected } = useWebSocket(
    "ws://localhost:8080"
  );
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim() !== "") {
      sendMessage(input);
      setInput("");
    }
  };
  return (
    <div className="w-[380px] bg-white rounded-lg shadow-lg p-4 text-black">
      <h2 className="text-xl font-bold mb-4 text-center">Chat App</h2>

      <p className="text-sm text-center mb-2">
        Status:{" "}
        <span className={isConnected ? "text-green-600" : "text-red-600"}>
          {isConnected ? "Connected" : "Disconnected"}
        </span>
      </p>

      <div className="h-80 overflow-y-auto bg-gray-50 rounded-md p-3 mb-4 flex flex-col gap-2">
        {messages.map((msg, i) => (
          <div
            key={i}
            className="bg-blue-100 text-blue-800 py-2 px-3 rounded-md max-w-[85%]"
          >
            {msg}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 border border-gray-300 rounded-md px-3 py-2"
          placeholder="Type message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 text-white px-4 rounded-md"
        >
          Send
        </button>
      </div>
    </div>
  );
}
