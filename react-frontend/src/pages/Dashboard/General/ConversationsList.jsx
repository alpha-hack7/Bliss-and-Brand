import { useNavigate } from "react-router";

export const ConversationsList = ({ conversations }) => {
  const navigate = useNavigate();
  const setConversation = (conversationId) => {
    navigate(`${conversationId}`);
  };
  return (
    <div className="messages-sidebar">
      <div>
        <h4>My messages</h4>
        <ul>
          {conversations.map((conversation) => (
            <li
              key={conversation.id}
              onClick={() => setConversation(conversation.id)}
            >
              {conversation.client}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
