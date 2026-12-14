// import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useSupplierOrders } from "../../../api/procurement/orders";
import DataTable from "../../../components/Dashboard/DataTable";
import Loader from "../../../components/general/loader.jsx";
import { formatDate } from "../../../utils/format.js";

// const SearchBar = () => {
//   return (
//     <div className="search-and-filter">
//       <form action="">
//         <div className="searchbar">
//           <input type="search" placeholder="Search RFQs" />
//           <FiSearch size={25} />
//         </div>
//       </form>
//       <div className="filters">
//         <span>Filters</span>
//         <select>
//           <option value="">Category</option>
//           <option value="">1</option>
//           <option value="">2</option>
//           <option value="">3</option>
//           <option value="">4</option>
//           <option value="">5</option>
//         </select>
//         <select name="" id="">
//           <option value="">Status</option>
//           <option value="">Open</option>
//           <option value="">Closing Soon</option>
//           <option value="">Closed</option>
//         </select>
//       </div>
//     </div>
//   );
// };

const Order_Page = () => {
  const { data: orders, isLoading, error } = useSupplierOrders();
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Something went wrong!");
  }
  if (orders.length <= 0) {
    return <p>You do not have any orders.</p>;
  }
  const order_columns = [
    {
      accessorKey: "index",
      header: "Index",
    },
    {
      accessorKey: "date_created",
      header: "Date Created",
      cell: ({ getValue }) => formatDate(getValue()),
    },
    {
      accessorKey: "delivery_status",
      header: "Status",
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => <Link to={`${row.original.id}`}>View</Link>,
    },
  ];
  return (
    <div>
      <h2>Orders</h2>
      <p>Browse available orders</p>
      {/* <SearchBar /> */}
      <div>
        <DataTable columns={order_columns} data={orders ?? []} />
      </div>
    </div>
  );
};

export default Order_Page;
