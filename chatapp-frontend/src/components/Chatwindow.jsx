import React, { useEffect, useRef, useState } from "react";
import { formatChatDate } from "../utils/dateHelpers";

// Avatar component
const Avatar = ({ name, size = 32, index = 0 }) => {
  const colors = [
    ["#6c63ff", "#a78bfa"],
    ["#06b6d4", "#6c63ff"],
    ["#ec4899", "#a78bfa"],
    ["#f59e0b", "#ef4444"],
    ["#22c55e", "#06b6d4"],
    ["#8b5cf6", "#ec4899"],
  ];
  const hash = name ? name.charCodeAt(0) + (name.charCodeAt(1) || 0) : 0;
  const [c1, c2] = colors[(hash + index) % colors.length];
  const initials = name ? name.slice(0, 2).toUpperCase() : "?";
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: `linear-gradient(135deg, ${c1}, ${c2})`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.36, fontWeight: "700", color: "white",
      flexShrink: 0, letterSpacing: "-0.01em",
    }}>
      {initials}
    </div>
  );
};

const formatTime = (ts) => {
  if (!ts) return "";
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
};

// Single message bubble
const MessageBubble = ({ msg, isOwn, showAvatar, senderIndex }) => {
  const [hovered, setHovered] = useState(false);
  const isImage = msg.content && /(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))|(data:image\/)/i.test(msg.content);

  return (
    <div
      className="msg-animate"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: isOwn ? "row-reverse" : "row",
        alignItems: "flex-end",
        gap: "8px",
        marginBottom: "4px",
        padding: "0 4px",
      }}
    >
      {/* Avatar */}
      <div style={{ width: 28, flexShrink: 0, marginBottom: 2 }}>
        {showAvatar && !isOwn && <Avatar name={msg.sender} size={28} index={senderIndex} />}
      </div>

      {/* Bubble + meta */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isOwn ? "flex-end" : "flex-start",
        maxWidth: "65%",
      }}>
        {/* Sender name (only for others, only when showAvatar) */}
        {!isOwn && showAvatar && (
          <span style={{ fontSize: "11px", fontWeight: "600", color: "var(--text-muted)", marginBottom: "4px", paddingLeft: "4px" }}>
            {msg.sender}
          </span>
        )}

        <div style={{
          padding: isImage ? "6px" : "10px 14px",
          borderRadius: isOwn ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
          background: isOwn ? "var(--bubble-out)" : "var(--bubble-in)",
          color: isOwn ? "var(--bubble-out-text)" : "var(--bubble-in-text)",
          fontSize: "14px",
          lineHeight: "1.5",
          wordBreak: "break-word",
          boxShadow: isOwn
            ? "0 2px 12px rgba(108,99,255,0.25)"
            : "0 2px 8px rgba(0,0,0,0.15)",
          border: isOwn ? "none" : "1px solid var(--border-subtle)",
          position: "relative",
        }}>
          {isImage ? (
            <img
              src={msg.content}
              alt="shared"
              style={{ maxWidth: "280px", borderRadius: "12px", display: "block" }}
            />
          ) : (
            msg.content
          )}
        </div>

        {/* Timestamp */}
        <span style={{
          fontSize: "10px",
          color: "var(--text-muted)",
          marginTop: "4px",
          opacity: hovered ? 1 : 0.6,
          transition: "opacity 0.2s",
          paddingLeft: isOwn ? 0 : "4px",
          paddingRight: isOwn ? "4px" : 0,
        }}>
          {formatTime(msg.timeStamp)}
          {isOwn && (
            <span style={{ marginLeft: "4px", color: "var(--accent-bright)" }}>✓✓</span>
          )}
        </span>
      </div>
    </div>
  );
};

// Date separator
const DateSeparator = ({ label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "16px 0" }}>
    <div style={{ flex: 1, height: "1px", background: "var(--border-subtle)" }} />
    <span style={{
      fontSize: "11px",
      color: "var(--text-muted)",
      background: "var(--bg-primary)",
      padding: "3px 10px",
      borderRadius: "99px",
      border: "1px solid var(--border-subtle)",
      whiteSpace: "nowrap",
      fontWeight: "500",
    }}>
      {label}
    </span>
    <div style={{ flex: 1, height: "1px", background: "var(--border-subtle)" }} />
  </div>
);

const ChatWindow = ({
  messages,
  currentUser,
  input,
  setInput,
  sendMessage,
  roomId,
  onToggleProfile,
  showProfile,
}) => {
  const chatBoxRef = useRef();
  const fileInputRef = useRef();
  const inputRef = useRef();
  const [isTyping, setIsTyping] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);

  // Auto scroll on new messages
  useEffect(() => {
    chatBoxRef.current?.scrollTo({ top: chatBoxRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  // Focus input on mount
  useEffect(() => { inputRef.current?.focus(); }, []);

  // Group messages by date
  const groupedMessages = messages.reduce((acc, msg) => {
    const dateKey = formatChatDate ? formatChatDate(msg.timeStamp) : new Date(msg.timeStamp).toLocaleDateString();
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(msg);
    return acc;
  }, {});

  // Build sender index map for consistent avatar colors
  const senderIndexMap = {};
  let senderCount = 0;
  messages.forEach((m) => {
    if (m.sender !== currentUser && !(m.sender in senderIndexMap)) {
      senderIndexMap[m.sender] = senderCount++;
    }
  });

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Future: upload and send
      console.log("File selected:", file.name);
    }
    e.target.value = null;
  };

  const onlineCount = 1; // placeholder

  return (
    <main style={{
      flex: 1,
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      background: "var(--bg-primary)",
      overflow: "hidden",
    }}>
      {/* ── Chat Header ── */}
      <div style={{
        padding: "14px 24px",
        background: "var(--bg-secondary)",
        borderBottom: "1px solid var(--border-subtle)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ position: "relative" }}>
            <div style={{
              width: 42,
              height: 42,
              borderRadius: "12px",
              background: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
            }}>
              💬
            </div>
            <span style={{
              position: "absolute",
              bottom: -1,
              right: -1,
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "var(--online)",
              border: "2px solid var(--bg-secondary)",
            }} className="pulse-online" />
          </div>
          <div>
            <h2 style={{ fontSize: "16px", fontWeight: "700", color: "var(--text-primary)" }}>
              {roomId ? `# ${roomId}` : "General"}
            </h2>
            <p style={{ fontSize: "12px", color: "var(--online)", fontWeight: "500" }}>
              ● Live · {messages.length} message{messages.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* Header actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button
            onClick={onToggleProfile}
            style={{
              padding: "7px 14px",
              borderRadius: "8px",
              border: "1px solid var(--border-default)",
              background: showProfile ? "var(--accent-dim)" : "transparent",
              color: showProfile ? "var(--accent-bright)" : "var(--text-secondary)",
              fontSize: "13px",
              fontWeight: "500",
              fontFamily: "inherit",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              transition: "all 0.15s",
            }}
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>
            </svg>
            Members
          </button>
        </div>
      </div>

      {/* ── Messages ── */}
      <div
        ref={chatBoxRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 24px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {messages.length === 0 ? (
          <div style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            opacity: 0.5,
          }}>
            <div style={{
              width: 64,
              height: 64,
              borderRadius: "20px",
              background: "var(--bg-elevated)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
            }}>
              💬
            </div>
            <p style={{ fontSize: "15px", fontWeight: "600", color: "var(--text-secondary)" }}>
              No messages yet
            </p>
            <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
              Say hello to start the conversation!
            </p>
          </div>
        ) : (
          Object.entries(groupedMessages).map(([date, msgs]) => (
            <div key={date}>
              <DateSeparator label={date} />
              {msgs.map((msg, idx) => {
                const isOwn = msg.sender === currentUser;
                const prevMsg = idx > 0 ? msgs[idx - 1] : null;
                const showAvatar = !prevMsg || prevMsg.sender !== msg.sender;
                return (
                  <MessageBubble
                    key={idx}
                    msg={msg}
                    isOwn={isOwn}
                    showAvatar={showAvatar}
                    senderIndex={senderIndexMap[msg.sender] ?? 0}
                  />
                );
              })}
            </div>
          ))
        )}

        {/* Typing indicator */}
        {isTyping && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "4px 0 4px 40px" }}>
            <div style={{
              padding: "10px 14px",
              background: "var(--bubble-in)",
              borderRadius: "18px 18px 18px 4px",
              border: "1px solid var(--border-subtle)",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}>
              <span className="typing-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--text-muted)", display: "inline-block" }} />
              <span className="typing-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--text-muted)", display: "inline-block" }} />
              <span className="typing-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--text-muted)", display: "inline-block" }} />
            </div>
          </div>
        )}
      </div>

      {/* ── Input Area ── */}
      <div style={{
        padding: "16px 24px",
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-subtle)",
        flexShrink: 0,
      }}>
        <div style={{
          display: "flex",
          alignItems: "flex-end",
          gap: "10px",
          background: "var(--bg-tertiary)",
          border: `1.5px solid ${inputFocused ? "var(--accent)" : "var(--border-subtle)"}`,
          borderRadius: "16px",
          padding: "8px 8px 8px 16px",
          boxShadow: inputFocused ? "0 0 0 3px var(--accent-dim)" : "none",
          transition: "border-color 0.2s, box-shadow 0.2s",
        }}>
          {/* Attach button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            title="Attach file"
            style={{
              width: 34,
              height: 34,
              borderRadius: "8px",
              border: "none",
              background: "transparent",
              color: "var(--text-muted)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
              transition: "color 0.15s, background 0.15s",
              marginBottom: "1px",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "var(--text-primary)"; e.currentTarget.style.background = "var(--bg-hover)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "transparent"; }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
            </svg>
          </button>
          <input ref={fileInputRef} type="file" accept="image/*,video/*,.pdf,.doc,.docx" onChange={handleFileChange} style={{ display: "none" }} />

          {/* Emoji button */}
          <button
            title="Emoji"
            style={{
              width: 34,
              height: 34,
              borderRadius: "8px",
              border: "none",
              background: "transparent",
              color: "var(--text-muted)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
              fontSize: "18px",
              marginBottom: "1px",
              transition: "color 0.15s, background 0.15s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-hover)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            😊
          </button>

          {/* Text input */}
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            onFocus={() => setInputFocused(true)}
            onBlur={() => setInputFocused(false)}
            placeholder="Message the room..."
            rows={1}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "var(--text-primary)",
              fontSize: "14px",
              fontFamily: "inherit",
              lineHeight: "1.5",
              resize: "none",
              maxHeight: "100px",
              overflowY: "auto",
              padding: "6px 0",
            }}
          />

          {/* Send button */}
          <button
            onClick={sendMessage}
            disabled={!input.trim()}
            className="send-btn"
            style={{
              width: 38,
              height: 38,
              borderRadius: "10px",
              border: "none",
              background: input.trim() ? "var(--accent)" : "var(--bg-hover)",
              color: input.trim() ? "white" : "var(--text-muted)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: input.trim() ? "pointer" : "not-allowed",
              flexShrink: 0,
              transition: "background 0.2s, box-shadow 0.2s, transform 0.1s",
              boxShadow: input.trim() ? "0 2px 12px var(--accent-glow)" : "none",
            }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M22 2 11 13"/>
            </svg>
          </button>
        </div>

        <p style={{ fontSize: "11px", color: "var(--text-muted)", textAlign: "center", marginTop: "8px" }}>
          Press <kbd style={{ background: "var(--bg-hover)", padding: "1px 5px", borderRadius: "4px", fontFamily: "var(--font-mono, monospace)", fontSize: "10px" }}>Enter</kbd> to send · <kbd style={{ background: "var(--bg-hover)", padding: "1px 5px", borderRadius: "4px", fontFamily: "var(--font-mono, monospace)", fontSize: "10px" }}>Shift+Enter</kbd> for new line
        </p>
      </div>
    </main>
  );
};

export default ChatWindow;
