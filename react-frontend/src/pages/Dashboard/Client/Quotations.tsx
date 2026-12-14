import { toast } from "react-toastify";
import { useClientQuotations } from "../../../api/procurement/quotations";
import Quotations_List from "../../../components/Dashboard/Client/Quotations";
import Loader from "../../../components/general/loader";
import "./css/quotations.css";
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
      </div>
      <Quotations_List quotations={quotations} />
    </>
  );
};

export default Quotations;
