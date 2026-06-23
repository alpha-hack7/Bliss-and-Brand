import { Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import Loader from "../../../api/loader";
import { useSupplierInvoices } from "../../../api/procurement/invoice";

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

const Invoice_List = () => {
  const { data: invoices, isLoading } = useSupplierInvoices();
  if (isLoading) return <Loader />;
  if (invoices.length <= 0) {
    return <p>You do not have any invoices</p>;
  }
  return (
    <div className="Quote-List-page">
      <h2>My Invoices</h2>
      <p>Track and manage all sent invoices.</p>
      <SearchBar />
      <table>
        <thead>
          <tr>
            <th>Invoice No:</th>
            <th>Status</th>
            <th>Client</th>
            <th>Items Count</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {invoices?.map((invoice) => (
            <tr className="invoice" key={invoice.id}>
              <td>{invoice.invoice_number}</td>
              <td>{invoice.status}</td>
              <td>{invoice.client_name}</td>
              <td align="right">{invoice.items.length}</td>
              <td align="right">{invoice.subtotal}</td>
              <td>
                <Link to={`${invoice.id}`}>View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Invoice_List;
