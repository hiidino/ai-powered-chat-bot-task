import { useState } from "react";
import { sendMessage } from "../api";

export default function ChatWidget() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const sessionId = "demo-session";

  const send = async () => {
    if (!input.trim()) return;

    setMessages(m => [...m, { role: "user", content: input }]);
    setLoading(true);
    setInput("");

    try {
      const res = await sendMessage(sessionId, input);
      setMessages(m => [...m, { role: "assistant", content: res.reply }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: 400, border: "1px solid #ccc", padding: 10 }}>
      <div style={{ height: 300, overflowY: "auto" }}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              textAlign: m.role === "user" ? "right" : "left",
              margin: "8px 0"
            }}
          >
            <b>{m.role === "user" ? "You" : "Bot"}:</b> {m.content}
          </div>
        ))}
        {loading && <div>Bot is typing...</div>}
      </div>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && send()}
        placeholder="Ask a question..."
        style={{ width: "100%" }}
      />
    </div>
  );
}
