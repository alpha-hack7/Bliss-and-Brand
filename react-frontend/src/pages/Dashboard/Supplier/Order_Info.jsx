import { useNavigate, useParams } from "react-router";
import {
  useApproveOrder,
  useRejectOrder,
  useSingleSupplierOrder,
} from "../../../api/procurement/orders";
import { formatDate } from "../../../components/general/format";

const Order_Info = () => {
  const rejectOrder = useRejectOrder();
  const approveOrder = useApproveOrder();
  const navigate = useNavigate();
  const { order_id } = useParams();
  const { data: order } = useSingleSupplierOrder(order_id);
  const ApproveOrder = async () => {
    try {
      await approveOrder.mutateAsync(order_id);
      navigate("create-invoice");
    } catch (error) {
      console.log(error);
    }
  };
  const RejectOrder = async () => {
    try {
      await rejectOrder.mutateAsync(order_id);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <h2>Order Details</h2>
      <p>{order?.index}</p>
      <p>Status: {order?.delivery_status}</p>
      <p>Created date: {formatDate(order?.date_created)}</p>
      <p>Client_name: {order?.client_name}</p>
      <p>Quotation ID: {order?.quotation_index}</p>
      <p>view full quotation</p>
      {order?.items.length > 0 && (
        <>
          <h3>Ordered items</h3>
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
      <p>Delivery Location: {order?.delivery_address}</p>
      <p>expected Delivery date: {formatDate(order?.expected_delivery_date)}</p>
      <p>Subtotal</p>
      <p>Tax</p>
      <p>Discounts (if any)</p>
      <p>Total Amount</p>
      <div className="buttons">
        <button onClick={RejectOrder}>Reject Order</button>
        <button onClick={ApproveOrder}>Approve Order</button>
      </div>
    </div>
  );
};

export default Order_Info;
