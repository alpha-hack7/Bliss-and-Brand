import { useParams, useNavigate } from "react-router-dom";
import {
  accept_quotation,
  reject_quotation,
  useSingleQuotation,
} from "../../../api/procurement/quotations";
import Loader from "../../../api/loader";
import "./css/quotations.css";
import { toast } from "react-toastify";

const Quote_Info = () => {
  const { fileid } = useParams();
  const navigate = useNavigate();
  const { data: _quotation, isLoading } = useSingleQuotation(fileid);
  if (isLoading) return <Loader />;
  const quotation = _quotation || [];
  const time = quotation?.delivery_time_days;
  const handleReject = async () => {
    await reject_quotation(fileid);
    toast.success("Quotation Rejected");
    navigate(-1);
  };
  const handleOrder = async () => {
    await accept_quotation(fileid);
    toast.success("Quotation Accepted.");
    navigate("order/");
  };
  return (
    <div className="quite-info-page">
      <h2>Quote Details </h2>
      <div className="quote-info">
        <p>
          <strong>Title:</strong> {quotation?.title}
        </p>
        <p>
          <strong>To be delivered in: </strong>
          {time}
          {time === 1 ? " day" : " days"}
        </p>
        <p>
          <strong>Supplier:</strong>
          {quotation?.supplier_name}
        </p>
        <p>
          <strong>Status:</strong> {quotation?.status}
        </p>
        <p>
          <strong>Valid Until:</strong> {quotation?.valid_until}
        </p>
        {quotation.items.length > 0 && (
          <>
            <h3>Items:</h3>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Total Price</th>
                </tr>
              </thead>
              <tbody>
                {quotation.items.map((item) => (
                  <tr key={item.rfq_item}>
                    <td>{item.item_name}</td>
                    <td>{item.quantity}</td>
                    <td>{item.unit_price}</td>
                    <td>{item.total_price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {quotation?.payment_terms.length > 0 && (
              <div>
                <h3>Payment Terms:</h3>
                <ul id="payment-terms">
                  {quotation.payment_terms.map((term, index) => (
                    <li key={index}>{term}</li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
      <div>
        <button onClick={handleReject}>Reject</button>
        <button onClick={handleOrder}>Order</button>
      </div>
    </div>
  );
};

export default Quote_Info;
