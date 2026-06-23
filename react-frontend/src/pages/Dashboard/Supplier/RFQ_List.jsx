import { Link } from "react-router-dom";
import "./css/rfq_list.css";
import { FiSearch } from "react-icons/fi";
import { useRfqs } from "../../../api/procurement/rfqs";
import Loader from "../../../api/loader";
import { formatDate } from "../../../components/general/format";
import { toast } from "react-toastify";

const SearchBar = () => {
  return (
    <div className="search-and-filter">
      <form action="">
        <div className="searchbar">
          <input type="search" placeholder="Search RFQs" />
          <FiSearch size={25} />
        </div>
      </form>
      <div className="filters">
        <span>Filters</span>
        <select>
          <option value="">Category</option>
          <option value="">1</option>
          <option value="">2</option>
          <option value="">3</option>
          <option value="">4</option>
          <option value="">5</option>
        </select>
        <select name="" id="">
          <option value="">Status</option>
          <option value="">Open</option>
          <option value="">Closing Soon</option>
          <option value="">Closed</option>
        </select>
      </div>
    </div>
  );
};

const RFQ_List = () => {
  const { data: rfqs, isLoading, error } = useRfqs();
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Something went wrong!");
  }
  if (!rfqs.results || rfqs.count === 0) {
    return <p>You do not have any requests for quotations</p>;
  }
  return (
    <div className="RFQ-page">
      <h2>RFQs</h2>
      <p>Browse available procurement opportunities</p>
      <SearchBar />
      <div className="rfqs-list">
        <table>
          <thead>
            <tr>
              <th>Index</th>
              <th>Title</th>
              <th>Category</th>
              <th>Location</th>
              <th>Status</th>
              <th>Deadline</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rfqs?.results.map((rfq_item) => (
              <tr className="rfq-item" key={rfq_item.id}>
                <td>{rfq_item.index}</td>
                <td>{rfq_item.title}</td>
                <td>{rfq_item.category}</td>
                <td>{rfq_item.location}</td>
                <td>{rfq_item.status}</td>
                <td>{formatDate(rfq_item.deadline)}</td>
                <td>
                  <Link to={`/dashboard/supplier/rfqs/${rfq_item.id}`}>
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RFQ_List;
