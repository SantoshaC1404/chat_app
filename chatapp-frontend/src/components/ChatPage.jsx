import React, { useEffect, useRef, useState } from "react";
import useChatContext from "../context/ChatContext";
import { useNavigate } from "react-router";
import SockJS from "sockjs-client";
import { Stomp } from "@stomp/stompjs";
import toast from "react-hot-toast";
import { baseURL } from "../config/AxiosHelper";
import { getMessagess } from "../services/RoomService";
import Sidebar from "./Sidebar";
import ChatWindow from "./Chatwindow";
import UserProfile from "./UserProfile";

const ChatPage = () => {
  const {
    roomId,
    currentUser,
    connected,
    setConnected,
    setRoomId,
    setCurrentUser,
  } = useChatContext();

  const navigate = useNavigate();

  useEffect(() => {
    if (!connected) navigate("/");
  }, [connected]);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [stompClient, setStompClient] = useState(null);
  const [showProfile, setShowProfile] = useState(true);
  const [participants, setParticipants] = useState([]);

  const isConnectedRef = useRef(false);

  // Load message history once
  useEffect(() => {
    if (!connected) return;
    (async () => {
      try {
        const msgs = await getMessagess(roomId);
        setMessages(msgs);
      } catch (e) {
        toast.error("Failed to load messages");
      }
    })();
  }, []);

  // Build participants list from messages
  useEffect(() => {
    const seen = new Set();
    const list = [];
    if (currentUser) {
      seen.add(currentUser);
      list.push({ userName: currentUser });
    }
    messages.forEach((m) => {
      if (!seen.has(m.sender)) {
        seen.add(m.sender);
        list.push({ userName: m.sender });
      }
    });
    setParticipants(list);
  }, [messages, currentUser]);

  // WebSocket — guarded against StrictMode double-mount
  useEffect(() => {
    if (!connected) return;
    if (isConnectedRef.current) return; // already connecting, skip second call
    isConnectedRef.current = true;

    const sock = new SockJS(`${baseURL}/chat`);
    const client = Stomp.over(sock);
    client.debug = () => {};

    // Show toast once here, before async connect, so it's covered by the ref guard
    // toast.success("Connected to room", { icon: "🔗", duration: 2000 });

    client.connect(
      {},
      () => {
        setStompClient(client);

        client.subscribe(`/topic/room/${roomId}`, (message) => {
          const newMessage = JSON.parse(message.body);

          // Deduplicate by sender + content + timestamp
          setMessages((prev) => {
            const isDuplicate = prev.some(
              (m) =>
                m.sender === newMessage.sender &&
                m.content === newMessage.content &&
                m.timeStamp === newMessage.timeStamp,
            );
            return isDuplicate ? prev : [...prev, newMessage];
          });
        });
      },
      (error) => {
        console.error("WebSocket error:", error);
        isConnectedRef.current = false; // allow reconnect on error
      },
    );

    return () => {
      isConnectedRef.current = false;
      if (client.connected) client.disconnect();
    };
  }, [roomId]);

  const sendMessage = () => {
    if (!stompClient || !connected || !input.trim()) return;
    stompClient.send(
      `/app/sendMessage/${roomId}`,
      {},
      JSON.stringify({ sender: currentUser, content: input.trim(), roomId }),
    );
    setInput("");
  };

  const handleLogout = () => {
    if (stompClient?.connected) stompClient.disconnect();
    setConnected(false);
    setRoomId("");
    setCurrentUser("");
    navigate("/");
    toast.success("Left the room", { icon: "👋" });
  };

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <Sidebar
        conversations={participants}
        selectedUser={currentUser}
        setSelectedUser={() => {}}
        currentUser={currentUser}
        roomId={roomId}
      />
      <ChatWindow
        messages={messages}
        currentUser={currentUser}
        input={input}
        setInput={setInput}
        sendMessage={sendMessage}
        roomId={roomId}
        onToggleProfile={() => setShowProfile((v) => !v)}
        showProfile={showProfile}
      />
      {showProfile && (
        <UserProfile
          user={{ userName: currentUser }}
          messages={messages}
          roomId={roomId}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
};

export default ChatPage;
