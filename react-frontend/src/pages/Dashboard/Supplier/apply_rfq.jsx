import { useNavigate, useParams } from "react-router";
import { useSingleRfq } from "../../../api/procurement/rfqs";
import Loader from "../../../components/general/loader";
import RFQ_Details from "../General/RFQ_Details";

const Apply_rfq = () => {
  const { fileid } = useParams();
  const navigate = useNavigate();
  const { data: rfq, isLoading } = useSingleRfq(fileid);
  if (isLoading) return <Loader />;
  const open = rfq?.status === "open";
  const applyRFQ = () => {
    navigate("apply/");
  };
  return (
    <div>
      <RFQ_Details />
      {open && (
        <div>
          <button onClick={applyRFQ}>Apply</button>
          <button
            onClick={() =>
              navigate("message-client", {
                state: { client_name: rfq?.client },
              })
            }
          >
            Message Client
          </button>
        </div>
      )}
    </div>
  );
};

export default Apply_rfq;
