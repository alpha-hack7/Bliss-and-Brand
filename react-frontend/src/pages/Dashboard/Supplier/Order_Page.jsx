import { useSupplierOrders } from "../../../api/procurement/orders";
import { Link } from "react-router-dom";
import { formatDate } from "../../../components/general/format";
import Loader from "../../../api/loader";
import { toast } from "react-toastify";
import { FiSearch } from "react-icons/fi";

const SearchBar = () => {
  return (
    <div className="search-and-filter">
      <form action="">
        <div className="searchbar">
          <input type="search" placeholder="Search RFQs" />
          <FiSearch size={25} />
        </div>
      </form>
      <div className="filters">
        <span>Filters</span>
        <select>
          <option value="">Category</option>
          <option value="">1</option>
          <option value="">2</option>
          <option value="">3</option>
          <option value="">4</option>
          <option value="">5</option>
        </select>
        <select name="" id="">
          <option value="">Status</option>
          <option value="">Open</option>
          <option value="">Closing Soon</option>
          <option value="">Closed</option>
        </select>
      </div>
    </div>
  );
};

const Order_Page = () => {
  const { data: orders, isLoading, error } = useSupplierOrders();
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Something went wrong!");
  }
  if (orders.length <= 0) {
    return <p>You do not have any orders.</p>;
  }
  return (
    <div>
      <h2>Orders</h2>
      <p>Browse available orders</p>
      <SearchBar />
      <div>
        <table>
          <thead>
            <tr>
              <th>Index</th>
              <th>Date Created</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders?.map((order) => (
              <tr key={order.id}>
                <td>{order.index}</td>
                <td>{formatDate(order.date_created)}</td>
                <td>{order.delivery_status}</td>
                <td>
                  <Link to={`${order.id}`}>View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Order_Page;
