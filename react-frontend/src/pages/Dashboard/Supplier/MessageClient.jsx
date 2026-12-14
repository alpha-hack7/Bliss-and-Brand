import { useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import { create_conversation } from "../../../api/message";
import Loader from "../../../components/general/loader";
import "./css/message-client.css";

const MessageClient = () => {
  const navigate = useNavigate();
  const { fileid } = useParams();
  const location = useLocation();
  const client_name = location.state?.client_name ?? "Guest";
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const textAreaRef = useRef(null);
  const handleChange = (e) => {
    setMessage(e.target.value);
    const t_area = textAreaRef.current;
    t_area.style.height = "auto";
    t_area.style.height = t_area.scrollHeight + "px";
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      content: message,
      rfq_id: fileid,
    };
    setLoading(true);
    try {
      await create_conversation(payload);
      navigate(-1);
      toast.success("Message Sent Successfully!");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setMessage("");
    }
  };
  return (
    <div className="message-client">
      <form onSubmit={handleSubmit}>
        <label htmlFor="client">
          Client: <input type="text" id="client" value={client_name} disabled />
        </label>
        <textarea
          ref={textAreaRef}
          placeholder="Type your message here ..."
          rows={5}
          value={message}
          onChange={(e) => handleChange(e)}
        ></textarea>
        <button type="submit">Send Message</button>
      </form>
      {loading && <Loader />}
    </div>
  );
};

export default MessageClient;
