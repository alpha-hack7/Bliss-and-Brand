import { useRfqDrafts } from "../../../api/procurement/rfqs";
import { formatDate } from "../../../components/general/format";
import { Link } from "react-router-dom";
const Drafts = () => {
  const { data: rfqs } = useRfqDrafts();
  return (
    <div className="RFQ">
      {Object.keys(rfqs ?? {}).length > 0 ? (
        <>
          <h2>Your drafts: {Object.keys(rfqs).length}</h2>
          <div className="rfq-table">
            <table>
              <thead>
                <tr>
                  <th>Index</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Deadline</th>
                  <th>Budget_max</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rfqs.map((rfq) => (
                  <tr key={rfq.id}>
                    <td>{rfq.index}</td>
                    <td>{rfq.title}</td>
                    <td>{rfq.category}</td>
                    <td>{rfq.location}</td>
                    <td>{formatDate(rfq.deadline)}</td>
                    <td>{rfq.budget_max}</td>
                    <td>
                      <Link to={`${rfq.id}`}>View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p>You have no drafts</p>
      )}
    </div>
  );
};

export default Drafts;
