import { useParams } from "react-router";
import { useSingleInvoice } from "../../../api/procurement/invoice.js";
import Loader from "../../../components/general/loader.jsx";
import { formatDate } from "../../../utils/format.js";
const Invoice_det = () => {
  const { invoice_id } = useParams();
  const { data: invoice, isLoading } = useSingleInvoice(invoice_id);
  if (isLoading) return <Loader />;
  return (
    <div>
      <h2>Invoice Details </h2>
      <div className="invoice-info">
        <p>
          <strong>Title:</strong> {invoice?.invoice_number}
        </p>

        <p>
          <strong>Client:</strong>
          {invoice?.client_name}
        </p>
        <p>
          <strong>Status:</strong> {invoice?.status}
        </p>
        <p>
          <strong>Contact:</strong>
        </p>
        <p>Tel: {invoice?.contact_phone}</p>
        <p>Name: {invoice?.contact_person}</p>
        <p>
          <strong>Delivery Address: </strong>
          {invoice?.delivery_address}
        </p>
        <p>
          <strong>Created At:</strong> {formatDate(invoice?.created_at)}
        </p>
        {invoice.items.length > 0 && (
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
                {invoice.items.map((item) => (
                  <tr key={item.rfq_item}>
                    <td>{item.item_name}</td>
                    <td align="right">{item.quantity}</td>
                    <td align="right">{item.unit_price}</td>
                    <td align="right">{item.total_price}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3} align="right">
                    Total
                  </td>
                  <td align="right">{invoice?.subtotal}</td>
                </tr>
              </tfoot>
            </table>
          </>
        )}
        {invoice?.notes?.length > 0 && <div>{invoice?.notes}</div>}
      </div>
    </div>
  );
};

export default Invoice_det;
