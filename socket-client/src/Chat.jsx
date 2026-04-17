import React, { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:3001");

function Chat() {
  const [message, setMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const [typing, setTyping] = useState("");

  const sendMessage = () => {
    if (message !== "") {
      socket.emit("send_message", message);
      setMessageList((list) => [...list, { msg: message, self: true }]);
      setMessage("");
    }
  };

  const handleTyping = () => {
    socket.emit("typing", "user is typing...");
  };

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessageList((list) => [...list, { msg: data, self: false }]);
    });

    socket.on("show_typing", (data) => {
      setTyping(data);
      setTimeout(() => {
        setTyping("");
      }, 1000);
    });
  }, []);

  return (
    <div>
      <h2>Chat App</h2>

      <div>
        {messageList.map((val, index) => (
          <div key={index}>
            <p style={{ color: val.self ? "blue" : "green" }}>{val.msg}</p>
          </div>
        ))}
      </div>

      <p>{typing}</p>

      <input
        type="text"
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          handleTyping();
        }}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default Chat;
