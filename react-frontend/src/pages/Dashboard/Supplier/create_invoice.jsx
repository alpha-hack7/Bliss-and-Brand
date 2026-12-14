import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useCreateInvoice } from "../../../api/procurement/invoice";
import { useSingleSupplierOrder } from "../../../api/procurement/orders";
import Loader from "../../../components/general/loader";

const Create_invoice = () => {
  const [notes, setNotes] = useState("");
  const createInvoice = useCreateInvoice();
  const navigate = useNavigate();
  const { order_id } = useParams();
  const { data: invoice, isLoading } = useSingleSupplierOrder(order_id);

  if (isLoading) return <Loader />;
  const sendInvoice = async () => {
    try {
      await createInvoice.mutateAsync({ notes, order_id });
      navigate("/dashboard/supplier/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div>
        <h2>Order #{invoice.index}</h2>

        <p>Client: {invoice.client_name}</p>
        <p>Address: {invoice.delivery_address}</p>

        {invoice.items.length > 0 && (
          <>
            <h3>Items</h3>
            <table>
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Total Price</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item) => (
                  <tr key={item.id}>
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
                    <strong>Total</strong>
                  </td>
                  <td align="true">{invoice.subtotal}</td>
                </tr>
              </tfoot>
            </table>
          </>
        )}
        <div className="notes">
          <label htmlFor="notes">Notes:</label>
          <textarea
            name="notes"
            id="notes"
            cols="30"
            rows="10"
            onChange={(e) => setNotes(e.target.value)}
            value={notes}
          ></textarea>
        </div>
      </div>
      <button onClick={() => navigate(-1)}>Back</button>
      <button onClick={sendInvoice}>Create Invoice</button>
    </div>
  );
};

export default Create_invoice;
