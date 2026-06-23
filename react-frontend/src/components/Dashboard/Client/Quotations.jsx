import { Link } from "react-router-dom";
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
  return (
    <div className="RFQ">
      <div className="rfq-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Index</th>
              <th>Status</th>
              <th>Valid Until</th>
              <th>Supplier</th>
              <th>Items Count</th>
            </tr>
          </thead>
          <tbody>
            {quotations?.results.map((quotation) => (
              <tr key={quotation.id}>
                <td>{quotation.title}</td>
                <td>{quotation.index}</td>
                <td>{quotation.status}</td>
                <td>{quotation.valid_until}</td>
                <td>{quotation.supplier_name}</td>
                <td align="center">{quotation.items.length}</td>
                <td>
                  <Link to={`/dashboard/client/quotations/${quotation.id}/`}>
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

export default Quotations_List;
