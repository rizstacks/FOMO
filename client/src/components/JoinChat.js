import { useState } from "react";

function JoinChat({ onJoin }) {
  const [username, setUsername] = useState("");

  return (
    <div className="join-container">
      <h2>Enter your username</h2>
      <input
        type="text"
        placeholder="Your name..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={() => onJoin(username)}>Join</button>
    </div>
  );
}

export default JoinChat;

