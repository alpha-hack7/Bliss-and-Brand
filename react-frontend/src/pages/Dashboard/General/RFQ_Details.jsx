// import { useOutletContext } from "react-router-dom";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../../api/loader";
import { useSingleRfq } from "../../../api/procurement/rfqs";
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
      <h3>RFQ Details / View RFQ</h3>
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
          <h4>Items:</h4>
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
        <h4>Requirements</h4>
        <ul>
          {rfq?.requirements.map((requirement) => (
            <li key={requirement}>{requirement}</li>
          ))}
        </ul>
      </div>
      <div className="attachments">
        <h4>Attachments</h4>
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
