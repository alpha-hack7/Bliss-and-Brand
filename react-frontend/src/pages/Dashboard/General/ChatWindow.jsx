import { useRef, useState } from "react";
import { FiSend } from "react-icons/fi";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import { send_message, useSingleConversations } from "../../../api/message";
import Loader from "../../../components/general/loader";
import { useAuth } from "../../../context/useAuth";

export const ChatWindow = () => {
  const { conversation_id } = useParams();
  const { user } = useAuth();
  const [value, setValue] = useState("");
  const [sending, setSending] = useState(false);
  const textAreaRef = useRef(null);
  const handleChange = (e) => {
    setValue(e.target.value);
    const t_area = textAreaRef.current;
    t_area.style.height = "auto";
    t_area.style.height = t_area.scrollHeight + "px";
  };
  const {
    data: messages,
    isLoading,
    error,
    refetch,
  } = useSingleConversations(conversation_id);
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Messages failed to load");
  }
  if (!messages) return null;
  const user_id = user.username;
  const sendMessage = async () => {
    if (!value.trim()) return;
    toast.info("Sending...");
    setSending(true);
    const payload = {
      content: value,
    };
    try {
      await send_message(payload, conversation_id);
      await refetch();
      setValue("");
      toast.success("Sent");
    } catch (error) {
      console.log(error);
    } finally {
      setSending(false);
    }
  };
  const handleKeyDown = async (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      await sendMessage();
    }
  };
  const formatDate = (c_date) => {
    const timestamp = new Date(c_date);
    const time = timestamp.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    // const date = timestamp.toLocaleDateString();
    return time;
  };
  return (
    <div className="messages-content">
      {messages && (
        <div className="conv-messages">
          {messages.map((chat) => (
            <div
              className={`chat ${user_id === chat.sender ? "mine" : "not-mine"} `}
              key={chat.id}
            >
              <div className="bubble">
                <p>{chat.content}</p>
                <span>{formatDate(chat.created_at)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="type-message">
        <div>
          <textarea
            placeholder="Type your message here ..."
            value={value}
            rows={1}
            onChange={(e) => handleChange(e)}
            onKeyDown={handleKeyDown}
            ref={textAreaRef}
          ></textarea>
          <button
            className="send-message"
            onClick={sendMessage}
            disabled={sending}
          >
            <FiSend color="white" />
          </button>
        </div>
      </div>
    </div>
  );
};
