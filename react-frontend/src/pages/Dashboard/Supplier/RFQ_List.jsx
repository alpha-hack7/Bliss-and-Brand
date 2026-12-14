// import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useRfqs } from "../../../api/procurement/rfqs";
import DataTable from "../../../components/Dashboard/DataTable";
import Loader from "../../../components/general/loader.jsx";
import { formatDate } from "../../../utils/format.js";
import "./css/rfq_list.css";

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

const RFQ_List = () => {
  const { data: rfqs, isLoading, error } = useRfqs();
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Something went wrong!");
  }
  if (!rfqs || !rfqs.results || rfqs.count === 0) {
    return <p>You do not have any requests for quotations</p>;
  }
  const rfqcolumns = [
    {
      accessorKey: "index",
      header: "Index",
    },
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "category",
      header: "Category",
    },
    {
      accessorKey: "location",
      header: "Location",
    },
    {
      accessorKey: "status",
      header: "Status",
    },
    {
      accessorKey: "deadline",
      header: "Deadline",
      cell: ({ getValue }) => formatDate(getValue()),
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => (
        <Link to={`/dashboard/supplier/rfqs/${row.original.id}`}>View</Link>
      ),
    },
  ];
  return (
    <div className="RFQ-page">
      <h2>RFQs</h2>
      <p>Browse available procurement opportunities</p>
      {/* <SearchBar /> */}
      <div className="rfqs-list">
        <DataTable columns={rfqcolumns} data={rfqs?.results ?? []} />
      </div>
    </div>
  );
};

export default RFQ_List;
