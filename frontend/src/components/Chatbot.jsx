import React, { useState } from "react";

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { text: input, user: true }]);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chatbot/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();
      setMessages(prev => [...prev, { text: `AI: ${data.reply}`, user: false }]);
    } catch (err) {
      setMessages(prev => [...prev, { text: "AI: Error getting AI response.", user: false }]);
    }

    setInput("");
    setLoading(false);
  };

  return (
    <>
      <button className="chatbot-toggle" onClick={() => setOpen(!open)}>💬</button>

      {open && (
        <div className="chatbot-widget">
          <div className="chat-window">
            {messages.map((msg, i) => (
              <div key={i} className={msg.user ? "user-msg" : "ai-msg"}>
                {msg.text}
              </div>
            ))}
            {loading && <div className="ai-msg">AI: Thinking...</div>}
          </div>

          <div className="chat-input">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={e => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;
