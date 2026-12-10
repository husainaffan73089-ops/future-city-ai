
"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(e) {
    e.preventDefault();
    if (!message.trim() || loading) return;

    const userMessage = message.trim();
    setMessages((old) => [...old, { role: "user", text: userMessage }]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Kuch galat ho gaya.");

      setMessages((old) => [...old, {
        role: "assistant",
        text: data.reply || data.text || "Jawab nahi mila."
      }]);
    } catch (error) {
      setMessages((old) => [...old, {
        role: "assistant",
        text: "Maaf kijiye, abhi jawab nahi mil saka. Thodi der baad koshish karein."
      }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="main">
      <section className="chat-box">
        <h1> FUTURE CITY AI </h1>
        <p className="subtitle">Aapka apna AI sahayak</p>

        <div className="messages">
          {messages.length === 0 && (
            <p className="welcome">
              Namaste! Aap mujhse Hindi ya English mein koi bhi sawal pooch sakte hain.
            </p>
          )}

          {messages.map((item, index) => (
            <div className={"message " + item.role} key={index}>
              <strong>{item.role === "user" ? "Aap" : "Future City AI"}</strong>
              <p>{item.text}</p>
            </div>
          ))}

          {loading && <p className="loading">AI jawab taiyar kar raha hai...</p>}
        </div>

        <form onSubmit={sendMessage} className="input-area">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Apna sawal likhein..."
          />
          <button type="submit" disabled={loading}>Bhejein</button>
        </form>
      </section>
    </main>
  );
    }
