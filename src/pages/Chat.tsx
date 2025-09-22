import { useState } from "react";

const Chat = () => {
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>(
    []
  );
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { sender: "You", text: input },
      { sender: "Bot", text: mockReply(input) },
    ];
    setMessages(newMessages);
    setInput("");
  };

  const mockReply = (text: string) => {
    if (text.toLowerCase().includes("hello")) return "Hi there! 👋";
    if (text.toLowerCase().includes("todo"))
      return "Don't forget to finish your tasks ✅";
    return "I'm just a simple mock bot 🤖";
  };

  return (
    <main className="max-w-xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Chat with Bot</h1>

      <div className="border p-4 h-80 overflow-y-auto space-y-2">
        {messages.map((msg, i) => (
          <p
            key={i}
            className={
              msg.sender === "You" ? "text-blue-600" : "text-green-600"
            }
          >
            <strong>{msg.sender}:</strong> {msg.text}
          </p>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 p-2 border rounded"
        />
        <button
          onClick={handleSend}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Send
        </button>
      </div>
    </main>
  );
};

export default Chat;
