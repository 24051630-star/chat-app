
import React, { useState } from "react";
import ChatRoom from "./ChatRoom";

export default function App() {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [joined, setJoined] = useState(false);

  return !joined ? (
    <div>
      <input placeholder="Username" onChange={(e)=>setUsername(e.target.value)} />
      <input placeholder="Room" onChange={(e)=>setRoom(e.target.value)} />
      <button onClick={()=>setJoined(true)}>Join</button>
    </div>
  ) : (
    <ChatRoom username={username} room={room} />
  );
}
