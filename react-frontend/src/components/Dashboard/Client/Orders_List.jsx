import { Link } from "react-router-dom";
import { formatDate } from "../../general/format";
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
  return (
    <div className="RFQ">
      <div className="rfq-table">
        <table>
          <thead>
            <tr>
              <th>Index</th>
              <th>Status</th>
              <th>Date Created</th>
              <th>Items Count</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.index}</td>
                <td>{order.delivery_status}</td>
                <td>{formatDate(order.date_created)}</td>
                <td align="center">{order.items.length}</td>
                <td>
                  <Link to={`/dashboard/client/orders/${order.id}/`}>View</Link>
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

export default Orders_List;
