import React, { useEffect, useRef, useState } from "react";
import "../styles/NotificationCenter.css";

export default function NotificationCenter() {
  const [messages, setMessages] = useState([]);
  const nativeAlert = useRef(null);
  useEffect(() => {
    nativeAlert.current = window.alert;
    window.alert = (message) => {
      const id = Date.now() + Math.random();
      const text = String(message || "Action completed.");
      const type = /unable|failed|error|cannot|please complete|not found/i.test(text) ? "error" : "success";
      setMessages((current) => [...current.slice(-3), { id, text, type }]);
      window.setTimeout(() => setMessages((current) => current.filter((item) => item.id !== id)), 4200);
    };
    return () => { window.alert = nativeAlert.current; };
  }, []);
  return <div className="fit-toast-stack" aria-live="polite">{messages.map((message) => <div className={"fit-toast " + message.type} key={message.id}><span className="fit-toast-icon">{message.type === "success" ? "✓" : "!"}</span><p>{message.text}</p><button onClick={() => setMessages((current) => current.filter((item) => item.id !== message.id))} aria-label="Dismiss notification">×</button></div>)}</div>;
}
