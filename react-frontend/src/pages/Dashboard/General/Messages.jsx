import { useState } from "react";
import { useParams } from "react-router-dom";
import { ChatWindow } from "./ChatWindow";
import { ConversationsList } from "./ConversationsList";
import "./css/messages.css";

const Messages = ({ conversations }) => {
  const { conversation_id } = useParams();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  window.addEventListener("resize", () => {
    setIsMobile(window.innerWidth < 768);
  });
  return (
    <div className="messages-layout">
      {(!isMobile || !conversation_id) && (
        <ConversationsList conversations={conversations} />
      )}
      {(!isMobile || conversation_id) && <ChatWindow />}
    </div>
  );
};

export default Messages;
