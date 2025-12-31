import React, { useEffect, useState } from "react";
import "../styles/AdminMessages.css";

const API_CONTACT = "http://localhost:5000/api/contact";

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMessages = async () => {
    try {
      const res = await fetch(API_CONTACT);
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error("Error loading contact messages:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  return (
    <div className="admin-messages-page">
      <header className="admin-messages-header">
        <h1>Contact Messages</h1>
        <p>View all messages sent from the MenStyle contact page.</p>
      </header>

      {loading ? (
        <p className="admin-messages-empty">Loading messages...</p>
      ) : messages.length === 0 ? (
        <p className="admin-messages-empty">No messages yet.</p>
      ) : (
        <div className="admin-messages-list">
          {messages.map((msg) => (
            <div key={msg.id} className="admin-message-card">
              <div className="admin-message-header-row">
                <div>
                  <h3>{msg.name}</h3>
                  <p className="admin-message-email">{msg.email}</p>
                </div>
                <span className="admin-message-date">
                  {new Date(msg.created_at).toLocaleString()}
                </span>
              </div>
              <p className="admin-message-body">{msg.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminMessages;
