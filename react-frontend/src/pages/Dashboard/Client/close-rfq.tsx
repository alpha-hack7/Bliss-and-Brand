import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import {
  cancel_rfq,
  close_rfq,
  open_rfq,
  useSingleRfq,
} from "../../../api/procurement/rfqs";
import Loader from "../../../components/general/loader";
import RFQ_Details from "../General/RFQ_Details";

const Close_rfq = () => {
  const { fileid } = useParams();
  const navigate = useNavigate();
  const { data: rfq, isLoading } = useSingleRfq(fileid);
  if (isLoading) return <Loader />;
  const open = rfq?.status === "open";
  const closeRFQ = async () => {
    try {
      await close_rfq(fileid);
      toast.success("RFQ closed.");
    } catch (error) {
      toast.error(error);
    } finally {
      navigate(-1);
    }
  };
  const openRFQ = async () => {
    try {
      await open_rfq(fileid);
      toast.success("RFQ Opened.");
    } catch (error) {
      toast.error(error);
    } finally {
      navigate(-1);
    }
  };
  const cancelRFQ = async () => {
    try {
      await cancel_rfq(fileid);
      toast.success("RFQ cancelled.");
    } catch (error) {
      toast.error(error);
    } finally {
      navigate(-1);
    }
  };
  return (
    <div>
      <RFQ_Details />
      {open ? (
        <button onClick={closeRFQ}>Close RFQ</button>
      ) : (
        <button onClick={openRFQ}>Open RFQ</button>
      )}
      <button onClick={cancelRFQ}>Delete RFQ</button>
    </div>
  );
};

export default Close_rfq;
