import { useEffect, useState } from "react";
import io from "socket.io-client";

// connect to your backend server
const socket = io("http://localhost:5000"); // change if your backend runs on a different port

function Chat({ username }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // tell the server who joined
    socket.emit("join", username);

    // receive messages
    socket.on("chatMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    // cleanup when leaving
    return () => {
      socket.off("chatMessage");
    };
  }, [username]);

  // send message
  const sendMessage = () => {
    if (message.trim()) {
      socket.emit("chatMessage", message);
      setMessage("");
    }
  };

  return (
    <div className="chat-container">
      <h2>Welcome, {username}!</h2>

      <div className="chat-box">
        {messages.map((m, i) => (
          <div key={i}>
            <strong>{m.username}:</strong> {m.text}
          </div>
        ))}
      </div>

      <div className="input-row">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chat;

