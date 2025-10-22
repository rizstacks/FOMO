import { useState } from "react";
import JoinChat from "./components/JoinChat";
import Chat from "./components/Chat"; // we'll make this next

function App() {
  const [username, setUsername] = useState("");

  return (
    <div className="App">
      {username ? (
        <Chat username={username} />
      ) : (
        <JoinChat onJoin={setUsername} />
      )}
    </div>
  );
}

export default App;


