import { Link } from "react-router-dom";
import DataTable from "../DataTable";
import Pagination from "./Pagination";

const Invoices_List = ({ invoices, setUrl }) => {
  const next = invoices?.next;
  const prev = invoices?.previous;
  const current_page = invoices?.current_page;
  const total_pages = invoices?.total_pages;
  const nextPage = async () => {
    setUrl(next);
  };
  const prevPage = async () => {
    setUrl(prev);
  };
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
      accessorKey: "subtotal",
      header: "Subtotal",
      cell: ({ getValue }) => (
        <div style={{ textAlign: "right" }}>{getValue()}</div>
      ),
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
        <Link to={`/dashboard/client/invoices/${row.original.id}/`}>View</Link>
      ),
    },
  ];
  return (
    <div className="RFQ">
      <div className="rfq-table">
        <DataTable columns={invoices_columns} data={invoices ?? []} />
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

export default Invoices_List;
