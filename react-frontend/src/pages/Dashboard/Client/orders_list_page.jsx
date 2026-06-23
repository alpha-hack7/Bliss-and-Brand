import { toast } from "react-toastify";
import Loader from "../../../api/loader";
import { useClientOrders } from "../../../api/procurement/orders";
import Orders_List from "../../../components/Dashboard/Client/Orders_List";

const Orders_list_page = () => {
  const { data: orders, isLoading, error } = useClientOrders();
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Failed to Fetch orders!");
  }
  if (!orders || orders.length === 0) {
    return <p>You have not made any orders.</p>;
  }
  return (
    <div>
      <div>
        <h2>Your orders</h2>
        <p>Track and manage all your orders in one place.</p>
        <p>
          View orders status, review details, and stay updated from request to
          completion.
        </p>
        <select>
          {/* use status.map -- fetch from backend */}
          <option>Pending</option>
          <option>Processing</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>
        <select>
          <option>This week</option>
          <option>This month</option>
          <option>Custom</option>
        </select>
        <input type="search" placeholder="Order ID / product / vendor name" />
      </div>
      <Orders_List orders={orders} />
    </div>
  );
};

export default Orders_list_page;
