import { toast } from "react-toastify";
import Loader from "../../../api/loader";
import { useClientInvoices } from "../../../api/procurement/invoice";
import Invoices_List from "../../../components/Dashboard/Client/Invoices_List";

const Invoice_list_page = () => {
  const { data: invoices, isLoading, error } = useClientInvoices();
  if (isLoading) return <Loader />;
  if (error) {
    toast.error("Failed to Fetch invoices!");
  }
  if (!invoices || invoices.length === 0) {
    return <p>You have not received any invoices.</p>;
  }
  return (
    <div>
      <div>
        <h2>Your Invoices</h2>
        <p>Track and manage all your Invoices in one place.</p>
        <p>
          View Invoices status, review details, and stay updated from request to
          completion.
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
        <input type="search" placeholder="Invoice ID / product / vendor name" />
      </div>
      <Invoices_List invoices={invoices} />
    </div>
  );
};

export default Invoice_list_page;
