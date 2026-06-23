import { Link } from "react-router-dom";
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
  return (
    <div className="RFQ">
      <div className="rfq-table">
        <table>
          <thead>
            <tr>
              <th>Invoice No:</th>
              <th>Status</th>
              <th>Subtotal</th>
              <th>Items Count</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {invoices?.map((invoice) => (
              <tr key={invoice.id}>
                <td>{invoice.invoice_number}</td>
                <td>{invoice.status}</td>
                <td align="right">{invoice.subtotal}</td>
                <td align="center">{invoice.items.length}</td>
                <td>
                  <Link to={`/dashboard/client/invoices/${invoice.id}/`}>
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
          <Pagination
            onNext={nextPage}
            onPrev={prevPage}
            next={next}
            prev={prev}
            col_no={7}
            page_no={current_page}
            total_pages={total_pages}
          />
        </table>
      </div>
    </div>
  );
};

export default Invoices_List;
