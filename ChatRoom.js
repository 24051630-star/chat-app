
import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000");

export default function ChatRoom({ username, room }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/messages/${room}`)
      .then(res => setMessages(res.data));

    socket.emit("joinRoom", { username, room });

    socket.on("receiveMessage", msg => {
      setMessages(prev => [...prev, msg]);
    });
  }, []);

  const send = () => {
    socket.emit("sendMessage", { room, sender: username, text });
    setText("");
  };

  return (
    <div>
      <h2>Room: {room}</h2>
      {messages.map((m,i)=>(
        <p key={i}><b>{m.sender}:</b> {m.text}</p>
      ))}
      <input value={text} onChange={(e)=>setText(e.target.value)} />
      <button onClick={send}>Send</button>
    </div>
  );
}
