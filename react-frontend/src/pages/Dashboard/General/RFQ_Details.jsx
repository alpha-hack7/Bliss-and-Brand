// import { useOutletContext } from "react-router-dom";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSingleRfq } from "../../../api/procurement/rfqs";
import Loader from "../../../api/loader";
import { toast } from "react-toastify";
import { formatDate } from "../../../components/general/format";

const RFQ_Details = () => {
  const navigate = useNavigate();
  const { fileid } = useParams();
  const { data: rfq, isLoading, error } = useSingleRfq(fileid);
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Something went wrong");
    navigate(-1);
  }
  const getFileName = (path) => {
    return path.split("/").pop();
  };
  return (
    <div>
      <h2>RFQ Details / View RFQ</h2>
      <div className="rfq-info">
        <p>
          <strong>Title: </strong> {rfq?.title}
        </p>
        <p>
          <strong>Budget: </strong> {rfq?.budget_max}
        </p>
        <p>
          <strong>Posted By: </strong> {rfq?.client}
        </p>
        <p>
          <strong>Status: </strong> {rfq?.status}
        </p>
        <p>
          <strong>Deadline: </strong> {formatDate(rfq?.deadline)}
        </p>
      </div>
      {rfq.items && rfq.items.length > 0 ? (
        <>
          <h3>Items:</h3>
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {rfq.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.item_name}</td>
                  <td>{item.quantity}</td>
                  <td>{item.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <></>
      )}
      <div className="requirements">
        <h3>Requirements</h3>
        <ul>
          {rfq?.requirements.map((requirement) => (
            <li key={requirement}>{requirement}</li>
          ))}
        </ul>
      </div>
      <div className="attachments">
        <h3>Attachments</h3>
        <ul>
          {rfq?.attachments.map((attachment) => (
            <li key={attachment.id}>
              <Link to={attachment.file}>{getFileName(attachment.file)}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RFQ_Details;
