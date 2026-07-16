import { lazy } from "react";
const { RFQ_List } = lazy(() =>
  import("../components/Dashboard/Client/RFQ").then((module) => ({
    default: module.RFQ_List,
  })),
);
const Profile = lazy(() => import("../pages/Dashboard/Client/Profile"));
const { ChatWindow } = lazy(() =>
  import("../pages/Dashboard/General/ChatWindow").then((module) => ({
    default: module.ChatWindow,
  })),
);
const { ConversationsList } = lazy(() =>
  import("../pages/Dashboard/General/ConversationsList").then((module) => ({
    default: module.ConversationsList,
  })),
);
const My_Messages = lazy(
  () => import("../pages/Dashboard/General/My_messages"),
);
const Notifications = lazy(
  () => import("../pages/Dashboard/General/Notifications"),
);
const Settings = lazy(() => import("../pages/Dashboard/General/Settings"));
const Apply_rfq = lazy(() => import("../pages/Dashboard/Supplier/apply_rfq"));
const Create_invoice = lazy(
  () => import("../pages/Dashboard/Supplier/create_invoice"),
);
const Invoice_Details = lazy(
  () => import("../pages/Dashboard/Supplier/Invoice_details"),
);
const Invoice_Page = lazy(
  () => import("../pages/Dashboard/Supplier/Invoice_Page"),
);
const Invoice_List = lazy(
  () => import("../pages/Dashboard/Supplier/Invoices_list"),
);
const MessageClient = lazy(
  () => import("../pages/Dashboard/Supplier/MessageClient"),
);
const Order_Info = lazy(() => import("../pages/Dashboard/Supplier/Order_Info"));
const Order_Page = lazy(() => import("../pages/Dashboard/Supplier/Order_Page"));
const Quote_Details = lazy(
  () => import("../pages/Dashboard/Supplier/Quote_Details"),
);
const Quote_Page = lazy(() => import("../pages/Dashboard/Supplier/Quote_Page"));
const Quote_List = lazy(() => import("../pages/Dashboard/Supplier/QuoteList"));
const RFQ_Layout = lazy(() => import("../pages/Dashboard/Supplier/RFQ_Layout"));
const S_Dashboard = lazy(
  () => import("../pages/Dashboard/Supplier/S_Dashboard"),
);
const SubmitQuotation = lazy(
  () => import("../pages/Dashboard/Supplier/SubmitQuotation"),
);

export const supplier_routes = [
  {
    index: true,
    element: <S_Dashboard />,
  },
  {
    path: "rfqs",
    element: <RFQ_Layout />,
    children: [
      {
        index: true,
        element: <RFQ_List />,
      },
      {
        path: ":fileid",
        element: <Apply_rfq />,
      },
      {
        path: ":fileid/apply",
        element: <SubmitQuotation />,
      },
      {
        path: ":fileid/message-client",
        element: <MessageClient />,
      },
    ],
  },

  {
    path: "quotations",
    element: <Quote_Page />,
    children: [
      {
        index: true,
        element: <Quote_List />,
      },
      {
        path: ":fileid",
        element: <Quote_Details />,
      },
    ],
  },
  {
    path: "order",
    element: <Order_Page />,
  },
  {
    path: "order/:order_id",
    element: <Order_Info />,
  },
  {
    path: "order/:order_id/create-invoice/",
    element: <Create_invoice />,
  },
  {
    path: "invoices",
    element: <Invoice_Page />,
    children: [
      {
        index: true,
        element: <Invoice_List />,
      },
      {
        path: ":invoice_id",
        element: <Invoice_Details />,
      },
    ],
  },
  {
    path: "settings",
    element: <Settings />,
  },
  {
    path: "messages",
    element: <My_Messages />,
    children: [
      {
        index: true,
        element: <ConversationsList />,
      },
      {
        path: ":conversation_id",
        element: <ChatWindow />,
      },
    ],
  },
  {
    path: "notifications",
    element: <Notifications />,
  },
  {
    path: "profile",
    element: <Profile />,
  },
];
