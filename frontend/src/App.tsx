import Chat from "./components/Chat";
import Chatt from "./components/Chatt";

export default function App() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gray-600 text-white">
      <Chat />
      <Chatt />
    </div>
  );
}
