import { toast } from "react-toastify";
import { useConversations } from "../../../api/message";
import Loader from "../../../components/general/loader";
import Messages from "../General/Messages";

const My_Messages = () => {
  const { data: conversations, isLoading, error } = useConversations();
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Conversations failed to load");
  }
  return (
    <div className="messages">
      {conversations?.length > 0 ? (
        <Messages conversations={conversations} />
      ) : (
        <p>No Messages sent to you</p>
      )}
    </div>
  );
};

export default My_Messages;
