import { useParams } from "react-router-dom";
import { useSingleQuotation } from "../../../api/procurement/quotations";
import Loader from "../../../components/general/loader";

const Quote_Details = () => {
  const { fileid } = useParams();
  const { data: _quotation, isLoading } = useSingleQuotation(fileid);
  if (isLoading) return <Loader />;
  const quotation = _quotation || [];
  return (
    <div>
      <h2>Quote Details </h2>
      <div className="quote-info">
        <p>
          <strong>Title:</strong> {quotation?.title}
        </p>

        <p>
          <strong>Client:</strong>
          {quotation?.client_name}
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
          </>
        )}
      </div>
    </div>
  );
};

export default Quote_Details;
