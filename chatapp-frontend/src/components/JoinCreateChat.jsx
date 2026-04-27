import React, { useState } from "react";
import toast from "react-hot-toast";
import { createRoomApi, joinChatApi } from "../services/RoomService";
import useChatContext from "../context/ChatContext";
import { useNavigate } from "react-router";

// Minimal SVG chat icon
const ChatIcon = () => (
  <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="52" height="52" rx="16" fill="url(#grad)" />
    <path d="M14 16h24a2 2 0 012 2v14a2 2 0 01-2 2H22l-6 4v-4h-2a2 2 0 01-2-2V18a2 2 0 012-2z" fill="white" fillOpacity="0.9" />
    <circle cx="21" cy="25" r="2" fill="#6c63ff" />
    <circle cx="26" cy="25" r="2" fill="#6c63ff" />
    <circle cx="31" cy="25" r="2" fill="#6c63ff" />
    <defs>
      <linearGradient id="grad" x1="0" y1="0" x2="52" y2="52" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6c63ff" />
        <stop offset="1" stopColor="#a78bfa" />
      </linearGradient>
    </defs>
  </svg>
);

const JoinCreateChat = () => {
  const [detail, setDetail] = useState({ roomId: "", userName: "" });
  const [loading, setLoading] = useState(null); // 'join' | 'create' | null
  const [focused, setFocused] = useState(null);

  const { setRoomId, setCurrentUser, setConnected } = useChatContext();
  const navigate = useNavigate();

  function handleFormInputChange(e) {
    setDetail({ ...detail, [e.target.name]: e.target.value });
  }

  function validateForm() {
    if (!detail.roomId.trim() || !detail.userName.trim()) {
      toast.error("Please fill in all fields");
      return false;
    }
    if (detail.userName.trim().length < 2) {
      toast.error("Name must be at least 2 characters");
      return false;
    }
    return true;
  }

  async function joinChat() {
    if (!validateForm()) return;
    setLoading("join");
    try {
      const room = await joinChatApi(detail.roomId.trim());
      toast.success("Joined room successfully!");
      setCurrentUser(detail.userName.trim());
      setRoomId(room.roomId);
      setConnected(true);
      navigate("/chat");
    } catch (error) {
      toast.error(error.message === "Room not found" ? "Room not found" : "Failed to join room");
    } finally {
      setLoading(null);
    }
  }

  async function createRoom() {
    if (!validateForm()) return;
    setLoading("create");
    try {
      const response = await createRoomApi(detail.roomId.trim());
      toast.success("Room created!");
      setCurrentUser(detail.userName.trim());
      setRoomId(response.roomId);
      setConnected(true);
      navigate("/chat");
    } catch (error) {
      toast.error(error?.response?.status === 400 ? "Room already exists" : "Failed to create room");
    } finally {
      setLoading(null);
    }
  }

  const inputStyle = (name) => ({
    width: "100%",
    padding: "12px 16px",
    borderRadius: "10px",
    border: `1.5px solid ${focused === name ? "var(--accent)" : "var(--border-default)"}`,
    background: "var(--bg-tertiary)",
    color: "var(--text-primary)",
    fontSize: "15px",
    fontFamily: "inherit",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    boxShadow: focused === name ? "0 0 0 3px var(--accent-dim)" : "none",
  });

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      background: "var(--bg-primary)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background decoration */}
      <div style={{
        position: "absolute",
        top: "-20%",
        right: "-10%",
        width: "600px",
        height: "600px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: "-10%",
        left: "-5%",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="join-card" style={{
        width: "100%",
        maxWidth: "420px",
        background: "var(--bg-secondary)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "20px",
        padding: "40px",
        boxShadow: "0 40px 80px rgba(0,0,0,0.4), 0 0 0 1px var(--border-subtle)",
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
            <ChatIcon />
          </div>
          <h1 style={{ fontSize: "24px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "6px" }}>
            Welcome to <span className="gradient-text">NexChat</span>
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-muted)" }}>
            Join an existing room or create a new one
          </p>
        </div>

        {/* Form fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "28px" }}>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "var(--text-secondary)", marginBottom: "8px", letterSpacing: "0.03em" }}>
              YOUR NAME
            </label>
            <input
              type="text"
              name="userName"
              value={detail.userName}
              onChange={handleFormInputChange}
              onFocus={() => setFocused("userName")}
              onBlur={() => setFocused(null)}
              onKeyDown={(e) => e.key === "Enter" && joinChat()}
              placeholder="Enter your display name"
              style={inputStyle("userName")}
              autoComplete="off"
              spellCheck="false"
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "var(--text-secondary)", marginBottom: "8px", letterSpacing: "0.03em" }}>
              ROOM ID
            </label>
            <input
              type="text"
              name="roomId"
              value={detail.roomId}
              onChange={handleFormInputChange}
              onFocus={() => setFocused("roomId")}
              onBlur={() => setFocused(null)}
              onKeyDown={(e) => e.key === "Enter" && joinChat()}
              placeholder="Enter or create a room ID"
              style={inputStyle("roomId")}
              autoComplete="off"
              spellCheck="false"
            />
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <button
            onClick={joinChat}
            disabled={loading !== null}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: "10px",
              border: "none",
              background: loading === "join" ? "var(--accent-dim)" : "var(--accent)",
              color: "white",
              fontSize: "15px",
              fontWeight: "600",
              fontFamily: "inherit",
              cursor: loading !== null ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "background 0.2s, box-shadow 0.2s, transform 0.1s",
              boxShadow: loading ? "none" : "0 4px 20px var(--accent-glow)",
            }}
            onMouseEnter={(e) => { if (!loading) e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
          >
            {loading === "join" ? (
              <span style={{ display: "flex", gap: "4px" }}>
                <span className="typing-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "white", display: "inline-block" }} />
                <span className="typing-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "white", display: "inline-block" }} />
                <span className="typing-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "white", display: "inline-block" }} />
              </span>
            ) : (
              <>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 3h6v6M10 14L21 3M21 21H3V3"/></svg>
                Join Room
              </>
            )}
          </button>

          <button
            onClick={createRoom}
            disabled={loading !== null}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: "10px",
              border: "1.5px solid var(--border-default)",
              background: "transparent",
              color: "var(--text-primary)",
              fontSize: "15px",
              fontWeight: "600",
              fontFamily: "inherit",
              cursor: loading !== null ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "border-color 0.2s, background 0.2s, transform 0.1s",
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.background = "var(--accent-dim)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border-default)";
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.transform = "";
            }}
          >
            {loading === "create" ? (
              <span style={{ display: "flex", gap: "4px" }}>
                <span className="typing-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--text-primary)", display: "inline-block" }} />
                <span className="typing-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--text-primary)", display: "inline-block" }} />
                <span className="typing-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--text-primary)", display: "inline-block" }} />
              </span>
            ) : (
              <>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
                Create Room
              </>
            )}
          </button>
        </div>

        <p style={{ textAlign: "center", marginTop: "24px", fontSize: "12px", color: "var(--text-muted)" }}>
          End-to-end secured · Real-time messaging
        </p>
      </div>
    </div>
  );
};

export default JoinCreateChat;
