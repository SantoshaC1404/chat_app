import React, { useState } from "react";

// Avatar component using consistent hash
const Avatar = ({ name, size = 40, index = 0 }) => {
  const colors = [
    ["#6c63ff", "#a78bfa"],
    ["#06b6d4", "#6c63ff"],
    ["#ec4899", "#a78bfa"],
    ["#f59e0b", "#ef4444"],
    ["#22c55e", "#06b6d4"],
    ["#8b5cf6", "#ec4899"],
  ];
  const [c1, c2] = colors[index % colors.length];
  const initials = name ? name.slice(0, 2).toUpperCase() : "?";

  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: `linear-gradient(135deg, ${c1}, ${c2})`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: size * 0.35,
      fontWeight: "700",
      color: "white",
      flexShrink: 0,
      letterSpacing: "-0.02em",
    }}>
      {initials}
    </div>
  );
};

const SearchIcon = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ color: "var(--text-muted)" }}>
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
);

const Sidebar = ({ conversations = [], selectedUser, setSelectedUser, currentUser, roomId }) => {
  const [search, setSearch] = useState("");

  const filtered = conversations.filter(conv =>
    conv.userName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <aside style={{
      width: "var(--sidebar-width)",
      minWidth: "var(--sidebar-width)",
      height: "100vh",
      background: "var(--bg-secondary)",
      borderRight: "1px solid var(--border-subtle)",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    }}>
      {/* Top header */}
      <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid var(--border-subtle)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: "8px",
              background: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <span style={{ fontSize: "18px", fontWeight: "700", color: "var(--text-primary)" }}>
              NexChat
            </span>
          </div>
          <button style={{
            width: 32,
            height: 32,
            borderRadius: "8px",
            background: "var(--bg-tertiary)",
            border: "1px solid var(--border-subtle)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "var(--text-secondary)",
          }}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        </div>

        {/* Search */}
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}>
            <SearchIcon />
          </div>
          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "9px 12px 9px 36px",
              background: "var(--bg-tertiary)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "10px",
              color: "var(--text-primary)",
              fontSize: "13px",
              fontFamily: "inherit",
              outline: "none",
            }}
          />
        </div>
      </div>

      {/* Current Room Badge */}
      {roomId && (
        <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border-subtle)" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 12px",
            background: "var(--accent-dim)",
            border: "1px solid rgba(108,99,255,0.2)",
            borderRadius: "8px",
          }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)" }} className="pulse-online" />
            <span style={{ fontSize: "12px", color: "var(--accent-bright)", fontWeight: "600" }}>
              Room: {roomId}
            </span>
          </div>
        </div>
      )}

      {/* Section label */}
      <div style={{ padding: "16px 16px 8px" }}>
        <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", letterSpacing: "0.08em" }}>
          PARTICIPANTS
        </span>
      </div>

      {/* Conversation list */}
      <div style={{ flex: 1, overflowY: "auto", padding: "0 8px 8px" }}>
        {filtered.length === 0 ? (
          <div style={{ padding: "32px 16px", textAlign: "center" }}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: "12px",
              background: "var(--bg-tertiary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px",
            }}>
              <svg width="22" height="22" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
              {search ? "No results" : "No participants yet"}
            </p>
          </div>
        ) : (
          filtered.map((conv, index) => {
            const isActive = selectedUser === conv.userName;
            const isMe = conv.userName === currentUser;
            return (
              <div
                key={index}
                className={`conv-item slide-in ${isActive ? "active" : ""}`}
                onClick={() => setSelectedUser(conv)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 10px",
                  borderRadius: "10px",
                  marginBottom: "2px",
                  borderLeft: isActive ? "2px solid var(--accent)" : "2px solid transparent",
                  background: isActive ? "var(--accent-dim)" : "transparent",
                  animationDelay: `${index * 0.04}s`,
                  position: "relative",
                }}
              >
                <div style={{ position: "relative" }}>
                  <Avatar name={conv.userName} size={42} index={index} />
                  <span style={{
                    position: "absolute",
                    bottom: 1,
                    right: 1,
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "var(--online)",
                    border: "2px solid var(--bg-secondary)",
                  }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <p style={{
                      fontSize: "14px",
                      fontWeight: isActive ? "600" : "500",
                      color: isActive ? "var(--accent-bright)" : "var(--text-primary)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}>
                      {conv.userName}{isMe ? " (You)" : ""}
                    </p>
                    <span style={{ fontSize: "11px", color: "var(--text-muted)", flexShrink: 0 }}>Now</span>
                  </div>
                  <p style={{
                    fontSize: "12px",
                    color: "var(--text-muted)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    marginTop: "2px",
                  }}>
                    Active in room
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom user badge */}
      <div style={{
        padding: "12px 16px",
        borderTop: "1px solid var(--border-subtle)",
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}>
        <Avatar name={currentUser} size={34} index={0} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: "13px", fontWeight: "600", color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {currentUser}
          </p>
          <p style={{ fontSize: "11px", color: "var(--online)" }}>● Online</p>
        </div>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)", flexShrink: 0 }} />
      </div>
    </aside>
  );
};

export default Sidebar;
