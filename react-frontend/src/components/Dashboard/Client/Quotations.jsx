import { Link } from "react-router-dom";
import DataTable from "../DataTable";
import Pagination from "./Pagination";

const Quotations_List = ({ quotations, setUrl }) => {
  const next = quotations?.next;
  const prev = quotations?.previous;
  const current_page = quotations?.current_page;
  const total_pages = quotations?.total_pages;
  const nextPage = async () => {
    setUrl(next);
  };
  const prevPage = async () => {
    setUrl(prev);
  };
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
      accessorKey: "supplier_name",
      header: "Supplier",
    },
    {
      accessorKey: "status",
      header: "Status",
    },
    {
      accessorKey: "valid_until",
      header: "Valid Until",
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
        <Link to={`/dashboard/client/quotations/${row.original.id}`}>View</Link>
      ),
    },
  ];
  return (
    <div className="RFQ">
      <div className="rfq-table">
        <DataTable columns={quote_columns} data={quotations?.results ?? []} />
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

export default Quotations_List;
