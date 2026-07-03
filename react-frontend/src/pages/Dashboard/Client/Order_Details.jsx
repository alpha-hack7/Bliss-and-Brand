import { useParams } from "react-router";
import { useSingleClientOrder } from "../../../api/procurement/orders";
// import Loader from "../../../components/api/loader";
// import { toast } from "react-toastify";
import { formatDate } from "../../../components/general/format";

const Order_Details = () => {
  const { order_id } = useParams();
  const { data: single_order } = useSingleClientOrder(order_id);
  const order = single_order ?? {};
  return (
    <div>
      {order && (
        <>
          <h2>Order_Details</h2>
          <h4>{order.index}</h4>
          {order.quotation_index && <h5>{order.quotation_index}</h5>}
          {order.rfq_index && <h5>{order.rfq_index}</h5>}

          <p>Supplier: {order.supplier}</p>

          <p>Created on: {formatDate(order.date_created)}</p>
          {order.delivery_address && (
            <p>Delivery Address: {order.delivery_address}</p>
          )}
          <p>Status: {order.delivery_status}</p>
          {order.contact_person && <p>Contact Person:{order.contact_person}</p>}
          {order.contact_phone && <p>Contact Phone: {order.contact_phone}</p>}
          {order.delivery_instructions && (
            <p>Delivery Instructions: {order.delivery_instructions}</p>
          )}
          {order.order_notes && <p>Order Notes:{order.order_notes}</p>}
          {order?.items?.length > 0 && (
            <>
              <h3>Items:</h3>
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
                  {order.items.map((item) => (
                    <tr key={item.id}>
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
        </>
      )}
    </div>
  );
};

export default Order_Details;
