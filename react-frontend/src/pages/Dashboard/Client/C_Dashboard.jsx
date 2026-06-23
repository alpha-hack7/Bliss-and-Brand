import { Overview_Cards } from "../../../components/Dashboard/Overview_Cards";
import { RFQ_List } from "../../../components/Dashboard/Client/RFQ";
// import { ProcurementTracker } from "../../../components/Dashboard/Client/ProcurementTracker";
import { useAuth } from "../../../context/useAuth";
import Loader from "../../../api/loader";
import { toast } from "react-toastify";

import { useClientRfqs } from "../../../api/procurement/rfqs";
import { useClientInvoices } from "../../../api/procurement/invoice";
import { useClientQuotations } from "../../../api/procurement/quotations";
import { useApprovedClientOrders } from "../../../api/procurement/orders";

import Invoices_List from "../../../components/Dashboard/Client/Invoices_List";
import Quotations_List from "../../../components/Dashboard/Client/Quotations";
import Orders_List from "../../../components/Dashboard/Client/Orders_List";
import { useState } from "react";

const Quotations = ({ quotations, setUrl }) => {
  return (
    <>
      {quotations?.count > 0 && (
        <>
          <h2>Recent Quotations</h2>
          <Quotations_List {...{ quotations, setUrl }} />
        </>
      )}
    </>
  );
};
const RFQs = ({ clientRfqs, setUrl }) => {
  return (
    <>
      <RFQ_List {...{ clientRfqs, setUrl }} />
    </>
  );
};
const Orders = ({ orders, setUrl }) => {
  return (
    <>
      {orders.length > 0 && (
        <>
          <h2>Recent Orders</h2>
          <Orders_List {...{ orders, setUrl }} />
        </>
      )}
    </>
  );
};
const Invoices = ({ invoices, setUrl }) => {
  return (
    <>
      {invoices?.length > 0 && (
        <>
          <h2>Recent Invoices</h2>
          <Invoices_List {...{ invoices, setUrl }} />
        </>
      )}
    </>
  );
};
const C_Dashboard = () => {
  const { user } = useAuth();
  const [rfq_url, setRfqUrl] = useState("procurement/rfq/my/");
  const [quote_url, setQuotationUrl] = useState(
    "procurement/quotations/client/my/",
  );
  const [order_url, setOrderUrl] = useState(
    "procurement/order/client/approved/",
  );
  const [invoice_url, setInvoiceUrl] = useState("procurement/invoice/client/");
  const clientRfqsQuery = useClientRfqs(rfq_url);
  const invoicesQuery = useClientInvoices(invoice_url);
  const quotationsQuery = useClientQuotations(quote_url);
  const ordersQuery = useApprovedClientOrders(order_url);

  if (
    clientRfqsQuery.isLoading ||
    invoicesQuery.isLoading ||
    quotationsQuery.isLoading ||
    ordersQuery.isLoading
  )
    return <Loader />;
  if (
    clientRfqsQuery.error ||
    invoicesQuery.error ||
    quotationsQuery.error ||
    ordersQuery.error
  ) {
    toast.error("Something went wrong");
  }
  const clientRfqs = clientRfqsQuery.data;
  const invoices = invoicesQuery.data;
  const quotations = quotationsQuery.data;
  const orders = ordersQuery.data;
  const client_overview_data = {
    active_requests: clientRfqs?.open_count || 0,
    pending_quotations: quotations?.count || 0,
    approved_orders: orders?.length || 0,
    completed_procurements: 0,
  };
  return (
    <div>
      <h2>Welcome Back, {user?.username}</h2>
      <Overview_Cards cards={client_overview_data} />
      <RFQs clientRfqs={clientRfqs} setUrl={setRfqUrl} />
      <Quotations quotations={quotations} setUrl={setQuotationUrl} />
      <Orders orders={orders} setUrl={setOrderUrl} />
      <Invoices invoices={invoices} setUrl={setInvoiceUrl} />
    </div>
  );
};

export default C_Dashboard;
