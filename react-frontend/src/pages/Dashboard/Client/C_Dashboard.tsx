import Dashboard_RFQ_List from "../../../components/Dashboard/Client/RFQ";
import { Overview_Cards } from "../../../components/Dashboard/Overview_Cards";
// import { ProcurementTracker } from "../../../components/Dashboard/Client/ProcurementTracker";
import { toast } from "react-toastify";
import Loader from "../../../components/general/loader";
import { useAuth } from "../../../context/useAuth";

import { useClientInvoices } from "../../../api/procurement/invoice";
import { useApprovedClientOrders } from "../../../api/procurement/orders";
import { useClientQuotations } from "../../../api/procurement/quotations";
import { useClientRfqs } from "../../../api/procurement/rfqs";

import { useState } from "react";
import Invoices_List from "../../../components/Dashboard/Client/Invoices_List";
import Orders_List from "../../../components/Dashboard/Client/Orders_List";
import Quotations_List from "../../../components/Dashboard/Client/Quotations";
interface QuotationsProps {
  quotations: any;
  setUrl: (url: string) => void;
}
const Quotations = ({ quotations, setUrl }: QuotationsProps) => {
  return (
    <>
      {quotations?.count > 0 && (
        <>
          <h3>Recent Quotations</h3>
          <Quotations_List {...{ quotations, setUrl }} />
        </>
      )}
    </>
  );
};
interface RFQProps {
  clientRfqs: any;
  setUrl: (url: string) => void;
}
const RFQs = ({ clientRfqs, setUrl }: RFQProps) => {
  return (
    <>
      <Dashboard_RFQ_List {...{ clientRfqs, setUrl }} />
    </>
  );
};
interface OrderProps {
  orders: any;
  setUrl: (url: string) => void;
}
const Orders = ({ orders, setUrl }: OrderProps) => {
  return (
    <>
      {orders.length > 0 && (
        <>
          <h3>Recent Orders</h3>
          <Orders_List {...{ orders, setUrl }} />
        </>
      )}
    </>
  );
};
interface InvoicesProps {
  invoices: any;
  setUrl: (url: string) => void;
}
const Invoices = ({ invoices, setUrl }: InvoicesProps) => {
  return (
    <>
      {invoices?.length > 0 && (
        <>
          <h3>Recent Invoices</h3>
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
