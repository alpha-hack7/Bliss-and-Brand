import { Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import { useSupplierQuotations } from "../../../api/procurement/quotations";
import Loader from "../../../api/loader";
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

const Quote_List = () => {
  // const { quotations } = useOutletContext();
  const { data: quotations, isLoading, error } = useSupplierQuotations();
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Something went wrong", {
      position: "top-right",
      autoClose: 2000,
    });
  }
  if (quotations.count === 0) {
    return <p>You have not made any quotations</p>;
  }
  return (
    <div className="Quote-List-page">
      <h2>My Quotations</h2>
      <p>Track and manage all submitted quotations.</p>
      <SearchBar />
      <table>
        <thead>
          <tr>
            <th>Index</th>
            <th>Title</th>
            <th>Client</th>
            <th>Status</th>
            <th>Deadline</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {quotations.results.map((quotation) => (
            <tr className="quotation" key={quotation.id}>
              <td>{quotation.index}</td>
              <td>{quotation.title}</td>
              <td>{quotation.client_name}</td>
              <td>{quotation.status}</td>
              <td>{quotation.valid_until}</td>
              <td>
                <Link to={`/dashboard/supplier/quotations/${quotation.id}`}>
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Quote_List;
