import React from "react";
import { Routes, Route } from "react-router";
import App from "../App";
import ChatPage from "../components/ChatPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route
        path="*"
        element={
          <div style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--bg-primary)",
            color: "var(--text-primary)",
            gap: "12px",
          }}>
            <div style={{ fontSize: "64px" }}>404</div>
            <p style={{ color: "var(--text-muted)", fontSize: "18px" }}>Page not found</p>
            <a href="/" style={{ color: "var(--accent)", fontSize: "14px" }}>← Back to home</a>
          </div>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
