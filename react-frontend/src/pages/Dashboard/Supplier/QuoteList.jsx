// import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../../api/loader";
import { useSupplierQuotations } from "../../../api/procurement/quotations";
import DataTable from "../../../components/Dashboard/DataTable";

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

const Quote_List = () => {
  // const { quotations } = useOutletContext();
  const { data: quotations, isLoading, error } = useSupplierQuotations();
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Something went wrong", {
      position: "top-right",
      autoClose: 2000,
    });
  }
  if (quotations.count === 0) {
    return <p>You have not made any quotations</p>;
  }
  const quote_columns = [
    {
      accessorKey: "index",
      header: "Index",
    },
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "client_name",
      header: "Client",
    },
    {
      accessorKey: "status",
      header: "Status",
    },
    {
      accessorKey: "valid_until",
      header: "Deadline",
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => (
        <Link to={`/dashboard/supplier/quotations/${row.original.id}`}>
          View
        </Link>
      ),
    },
  ];
  return (
    <div className="Quote-List-page">
      <h2>My Quotations</h2>
      <p>Track and manage all submitted quotations.</p>
      {/* <SearchBar /> */}
      <DataTable columns={quote_columns} data={quotations?.results ?? []} />
    </div>
  );
};

export default Quote_List;
