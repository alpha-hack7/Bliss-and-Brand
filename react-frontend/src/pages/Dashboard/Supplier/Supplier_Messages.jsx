import { toast } from "react-toastify";
import Messages from "../General/Messages";
import Loader from "../../../api/loader";
import { useConversations } from "../../../api/message";

const Supplier_Messages = () => {
  const { data: conversations, isLoading, error } = useConversations();
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Conversations failed to load");
  }
  return (
    <>
      {conversations?.length > 0 ? (
        <section>
          <Messages conversations={conversations} />
        </section>
      ) : (
        <p>No Messages sent to you</p>
      )}
    </>
  );
};

export default Supplier_Messages;
