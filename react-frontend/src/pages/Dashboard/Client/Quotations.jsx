import { toast } from "react-toastify";
import Loader from "../../../api/loader";
import { useClientQuotations } from "../../../api/procurement/quotations";
import "./css/quotations.css";
import Quotations_List from "../../../components/Dashboard/Client/Quotations";
const Quotations = () => {
  const { data: quotations, isLoading, error } = useClientQuotations();
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Something went wrong");
  }

  if (!quotations || quotations.count === 0) {
    return <p>No quotations received yet.</p>;
  }

  return (
    <>
      <div>
        <h2>Your Quotations</h2>
        <p>Track and manage all your quotations in one place.</p>
        <p>
          View quotations status, review details, and stay updated from request
          to completion.
        </p>
        <select>
          {/* use status.map -- fetch from backend */}
          <option>Pending</option>
          <option>Processing</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>
        <select>
          <option>This week</option>
          <option>This month</option>
          <option>Custom</option>
        </select>
        <input
          type="search"
          placeholder="Quotation ID / product / vendor name"
        />
      </div>
      <Quotations_List quotations={quotations} />
    </>
  );
};

export default Quotations;
