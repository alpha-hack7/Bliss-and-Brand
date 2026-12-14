import { Link } from "react-router";
import { useRfqDrafts } from "../../../api/procurement/rfqs.js";
import DataTable from "../../../components/Dashboard/DataTable.jsx";
import { formatDate } from "../../../utils/format.js";
const Drafts = () => {
  const { data: rfqs } = useRfqDrafts();
  const drafts_columns = [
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
      accessorKey: "deadline",
      header: "Deadline",
      cell: ({ getValue }) => formatDate(getValue()),
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => <Link to={`${row.original.id}`}>View</Link>,
    },
  ];

  return (
    <div className="RFQ">
      {Object.keys(rfqs ?? {}).length > 0 ? (
        <>
          <h2>Your drafts: {Object.keys(rfqs).length}</h2>
          <div className="rfq-table">
            <DataTable columns={drafts_columns} data={rfqs} />
          </div>
        </>
      ) : (
        <p>You have no drafts</p>
      )}
    </div>
  );
};

export default Drafts;
