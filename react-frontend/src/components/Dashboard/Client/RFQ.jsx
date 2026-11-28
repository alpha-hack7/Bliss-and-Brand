import { Link, useNavigate } from "react-router-dom";
import { formatDate } from "../../../utils/format.js";
import DataTable from "../DataTable";
import Pagination from "./Pagination";

const Dashboard_RFQ_List = ({ clientRfqs, setUrl }) => {
  const navigate = useNavigate();
  const next = clientRfqs?.next;
  const prev = clientRfqs?.previous;
  const current_page = clientRfqs?.current_page;
  const total_pages = clientRfqs?.total_pages;
  const nextPage = async () => {
    setUrl(next);
  };
  const prevPage = async () => {
    setUrl(prev);
  };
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
        <Link to={`/dashboard/client/rfq/${row.original.id}`}>View</Link>
      ),
    },
  ];
  return (
    <div className="RFQ">
      <h3>Requests For Quotations</h3>
      {clientRfqs.count > 0 ? (
        <div className="rfq-table">
          <DataTable columns={rfqcolumns} data={clientRfqs?.results ?? []} />
          <Pagination
            col_no={6}
            onPrev={prevPage}
            onNext={nextPage}
            prev={prev}
            next={next}
            page_no={current_page}
            total_pages={total_pages}
          />
        </div>
      ) : (
        <div>You haven't requested for a quotation yet!</div>
      )}
      <button className="new-RFQ" onClick={() => navigate("create-rfq")}>
        + New RFQ
      </button>
    </div>
  );
};
export default Dashboard_RFQ_List;
