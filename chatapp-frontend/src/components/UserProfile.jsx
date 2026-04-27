import React, { useState } from "react";

const Avatar = ({ name, size = 72 }) => {
  const colors = [["#6c63ff", "#a78bfa"]];
  const [c1, c2] = colors[0];
  const initials = name ? name.slice(0, 2).toUpperCase() : "?";
  return (
    <div style={{
      width: size, height: size, borderRadius: "24px",
      background: `linear-gradient(135deg, ${c1}, ${c2})`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.32, fontWeight: "700", color: "white",
      letterSpacing: "-0.02em",
      boxShadow: "0 8px 32px rgba(108,99,255,0.35)",
    }}>
      {initials}
    </div>
  );
};

const StatCard = ({ icon, label, value }) => (
  <div style={{
    flex: 1,
    padding: "12px",
    background: "var(--bg-tertiary)",
    borderRadius: "12px",
    border: "1px solid var(--border-subtle)",
    textAlign: "center",
  }}>
    <div style={{ fontSize: "20px", marginBottom: "4px" }}>{icon}</div>
    <p style={{ fontSize: "18px", fontWeight: "700", color: "var(--text-primary)" }}>{value}</p>
    <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>{label}</p>
  </div>
);

const UserProfile = ({ user, media = [], onLogout, messages = [], roomId }) => {
  const [activeTab, setActiveTab] = useState("info");

  const msgCount = messages.filter(m => m.sender === user?.userName).length;
  const imageMessages = messages.filter(m =>
    m.content && /(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))|(data:image\/)/i.test(m.content)
  );

  const tabs = [
    { id: "info", label: "Info" },
    { id: "media", label: `Media (${imageMessages.length})` },
  ];

  const infoItems = [
    {
      icon: (
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
        </svg>
      ),
      label: "Username",
      value: user?.userName || "—",
    },
    {
      icon: (
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      ),
      label: "Room",
      value: roomId ? `# ${roomId}` : "—",
    },
    {
      icon: (
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      label: "Joined",
      value: "Just now",
    },
    {
      icon: (
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      label: "Status",
      value: "🟢 Online",
    },
  ];

  return (
    <aside style={{
      width: "var(--profile-width)",
      minWidth: "var(--profile-width)",
      height: "100vh",
      background: "var(--bg-secondary)",
      borderLeft: "1px solid var(--border-subtle)",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    }}>
      {/* Profile Hero */}
      <div style={{
        padding: "28px 20px 20px",
        textAlign: "center",
        borderBottom: "1px solid var(--border-subtle)",
        background: "linear-gradient(180deg, var(--bg-tertiary) 0%, var(--bg-secondary) 100%)",
      }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "14px" }}>
          <div style={{ position: "relative" }}>
            <Avatar name={user?.userName} size={68} />
            <span style={{
              position: "absolute",
              bottom: 2,
              right: 2,
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "var(--online)",
              border: "2.5px solid var(--bg-secondary)",
            }} className="pulse-online" />
          </div>
        </div>

        <h3 style={{ fontSize: "18px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "4px" }}>
          {user?.userName || "Unknown"}
        </h3>
        <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "16px" }}>
          Active member · Room participant
        </p>

        {/* Stats */}
        <div style={{ display: "flex", gap: "8px" }}>
          <StatCard icon="💬" label="Messages" value={msgCount} />
          <StatCard icon="🖼️" label="Media" value={imageMessages.length} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex",
        borderBottom: "1px solid var(--border-subtle)",
        padding: "0 16px",
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              padding: "12px 4px",
              background: "transparent",
              border: "none",
              borderBottom: activeTab === tab.id ? "2px solid var(--accent)" : "2px solid transparent",
              color: activeTab === tab.id ? "var(--accent-bright)" : "var(--text-muted)",
              fontSize: "13px",
              fontWeight: "600",
              fontFamily: "inherit",
              cursor: "pointer",
              transition: "color 0.15s",
              marginBottom: "-1px",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
        {activeTab === "info" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {infoItems.map((item, i) => (
              <div key={i} style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 12px",
                background: "var(--bg-tertiary)",
                borderRadius: "10px",
                border: "1px solid var(--border-subtle)",
              }}>
                <div style={{
                  width: 30,
                  height: 30,
                  borderRadius: "8px",
                  background: "var(--accent-dim)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent-bright)",
                  flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <div>
                  <p style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "2px" }}>{item.label}</p>
                  <p style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: "500" }}>{item.value}</p>
                </div>
              </div>
            ))}

            {/* Divider */}
            <div style={{ height: "1px", background: "var(--border-subtle)", margin: "8px 0" }} />

            {/* About section */}
            <div style={{
              padding: "12px",
              background: "var(--bg-tertiary)",
              borderRadius: "10px",
              border: "1px solid var(--border-subtle)",
            }}>
              <p style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "6px", fontWeight: "600" }}>ABOUT</p>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                Hey there! I'm using NexChat to connect in real-time.
              </p>
            </div>
          </div>
        )}

        {activeTab === "media" && (
          <div>
            {imageMessages.length === 0 ? (
              <div style={{
                padding: "40px 0",
                textAlign: "center",
                color: "var(--text-muted)",
              }}>
                <div style={{ fontSize: "36px", marginBottom: "8px" }}>🖼️</div>
                <p style={{ fontSize: "13px" }}>No media shared yet</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                {imageMessages.map((msg, i) => (
                  <div key={i} style={{
                    aspectRatio: "1",
                    borderRadius: "8px",
                    overflow: "hidden",
                    background: "var(--bg-elevated)",
                  }}>
                    <img
                      src={msg.content}
                      alt=""
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Logout button */}
      <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border-subtle)" }}>
        <button
          onClick={onLogout}
          style={{
            width: "100%",
            padding: "11px",
            borderRadius: "10px",
            border: "1px solid rgba(239,68,68,0.3)",
            background: "rgba(239,68,68,0.08)",
            color: "#ef4444",
            fontSize: "14px",
            fontWeight: "600",
            fontFamily: "inherit",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            transition: "background 0.2s, border-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(239,68,68,0.15)";
            e.currentTarget.style.borderColor = "rgba(239,68,68,0.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(239,68,68,0.08)";
            e.currentTarget.style.borderColor = "rgba(239,68,68,0.3)";
          }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          Leave Room
        </button>
      </div>
    </aside>
  );
};

export default UserProfile;
