import { createContext, useContext, useState, useEffect } from "react";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [roomId, setRoomId] = useState(() => sessionStorage.getItem("roomId") || "");
  const [currentUser, setCurrentUser] = useState(() => sessionStorage.getItem("currentUser") || "");
  const [connected, setConnected] = useState(() => sessionStorage.getItem("connected") === "true");

  // Persist to session storage so page refresh doesn't kick user out
  useEffect(() => {
    sessionStorage.setItem("roomId", roomId);
  }, [roomId]);

  useEffect(() => {
    sessionStorage.setItem("currentUser", currentUser);
  }, [currentUser]);

  useEffect(() => {
    sessionStorage.setItem("connected", String(connected));
  }, [connected]);

  return (
    <ChatContext.Provider
      value={{
        roomId,
        currentUser,
        connected,
        setRoomId,
        setCurrentUser,
        setConnected,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

const useChatContext = () => useContext(ChatContext);
export default useChatContext;
