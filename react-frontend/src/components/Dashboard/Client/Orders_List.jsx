import { Link } from "react-router-dom";
import { formatDate } from "../../../utils/format.js";
import DataTable from "../DataTable";
import Pagination from "./Pagination";

const Orders_List = ({ orders, setUrl }) => {
  const next = orders?.next;
  const prev = orders?.previous;
  const current_page = orders?.current_page;
  const total_pages = orders?.total_pages;
  const nextPage = async () => {
    setUrl(next);
  };
  const prevPage = async () => {
    setUrl(prev);
  };
  const orders_columns = [
    {
      accessorKey: "index",
      header: "Index",
    },
    {
      accessorKey: "delivery_status",
      header: "Status",
    },
    {
      accessorKey: "date_created",
      header: "Date Created",
      cell: ({ getValue }) => formatDate(getValue()),
    },
    {
      accessorKey: "items",
      header: "Items Count",
      cell: ({ getValue }) => (
        <div style={{ textAlign: "center" }}>{getValue().length}</div>
      ),
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => (
        <Link to={`/dashboard/client/orders/${row.original.id}/`}>View</Link>
      ),
    },
  ];
  return (
    <div className="RFQ">
      <div className="rfq-table">
        <DataTable columns={orders_columns} data={orders ?? []} />
        <Pagination
          onNext={nextPage}
          onPrev={prevPage}
          next={next}
          prev={prev}
          col_no={7}
          page_no={current_page}
          total_pages={total_pages}
        />
      </div>
    </div>
  );
};

export default Orders_List;
