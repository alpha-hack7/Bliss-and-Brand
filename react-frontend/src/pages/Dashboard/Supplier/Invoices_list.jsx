// import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useSupplierInvoices } from "../../../api/procurement/invoice";
import DataTable from "../../../components/Dashboard/DataTable";
import Loader from "../../../components/general/loader";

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

const Invoice_List = () => {
  const { data: invoices, isLoading } = useSupplierInvoices();
  if (isLoading) return <Loader />;
  if (invoices.length <= 0) {
    return <p>You do not have any invoices</p>;
  }
  const invoices_columns = [
    {
      accessorKey: "invoice_number",
      header: "Invoice No:",
    },
    {
      accessorKey: "status",
      header: "Status",
    },
    {
      accessorKey: "client_name",
      header: "Client",
    },
    {
      accessorKey: "items",
      header: "Items Count",
      cell: ({ getValue }) => (
        <div style={{ textAlign: "right" }}>{getValue().length}</div>
      ),
    },
    {
      accessorKey: "subtotal",
      header: "Subtotal",
      cell: ({ getValue }) => (
        <div style={{ textAlign: "right" }}>{getValue()}</div>
      ),
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => <Link to={`${row.original.id}`}>View</Link>,
    },
  ];
  return (
    <div className="Quote-List-page">
      <h2>My Invoices</h2>
      <p>Track and manage all sent invoices.</p>
      {/* <SearchBar /> */}
      <DataTable columns={invoices_columns} data={invoices} />
    </div>
  );
};

export default Invoice_List;
