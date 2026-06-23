import { formatDate } from "../../general/format";
import { Link, useNavigate } from "react-router-dom";
import Pagination from "./Pagination";

export const RFQ_List = ({ clientRfqs, setUrl }) => {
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
  return (
    <div className="RFQ">
      <h2>Requests For Quotations</h2>
      {clientRfqs.count > 0 ? (
        <div className="rfq-table">
          <table>
            <thead>
              <tr>
                <th>Index</th>
                <th>Title</th>
                <th>Category</th>
                <th>Status</th>
                <th>Deadline</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {clientRfqs.results.map((request) => (
                <tr className="request" key={request.id}>
                  <td>{request.index}</td>
                  <td>{request.title}</td>
                  <td>{request.category}</td>
                  <td>{request.status}</td>
                  <td>{formatDate(request.deadline)}</td>
                  <td>
                    <Link to={`/dashboard/client/rfq/${request.id}/`}>
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
            <Pagination
              col_no={6}
              onPrev={prevPage}
              onNext={nextPage}
              prev={prev}
              next={next}
              page_no={current_page}
              total_pages={total_pages}
            />
          </table>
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
