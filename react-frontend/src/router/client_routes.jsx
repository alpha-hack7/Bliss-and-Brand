import { lazy } from "react";
const C_Dashboard = lazy(() => import("../pages/Dashboard/Client/C_Dashboard"));
const Close_rfq = lazy(() => import("../pages/Dashboard/Client/close-rfq"));
const CreateOrder = lazy(
  () => import("../pages/Dashboard/Client/create_order"),
);
const Create_RFQ = lazy(() => import("../pages/Dashboard/Client/create_RFQ"));
const Draft_details = lazy(
  () => import("../pages/Dashboard/Client/draft_details"),
);
const Drafts = lazy(() => import("../pages/Dashboard/Client/drafts"));
const Invoice_det = lazy(() => import("../pages/Dashboard/Client/Invoice_det"));
const Invoice_list_page = lazy(
  () => import("../pages/Dashboard/Client/Invoice_list_page"),
);
const Invoices = lazy(() => import("../pages/Dashboard/Client/Invoices"));
const Order_Details = lazy(
  () => import("../pages/Dashboard/Client/Order_Details"),
);
const Orders = lazy(() => import("../pages/Dashboard/Client/Orders"));
const Orders_list_page = lazy(
  () => import("../pages/Dashboard/Client/orders_list_page"),
);
const Profile = lazy(() => import("../pages/Dashboard/Client/Profile"));
const Quotations = lazy(() => import("../pages/Dashboard/Client/Quotations"));
const Quote_Info = lazy(() => import("../pages/Dashboard/Client/Quotes_Info"));
const Quotes_Page = lazy(() => import("../pages/Dashboard/Client/Quotes_Page"));
const My_Messages = lazy(
  () => import("../pages/Dashboard/General/My_messages"),
);
const Notifications = lazy(
  () => import("../pages/Dashboard/General/Notifications"),
);
const Settings = lazy(() => import("../pages/Dashboard/General/Settings"));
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

export const client_routes = [
  {
    index: true,
    element: <C_Dashboard />,
  },
  {
    path: "rfq/:fileid",
    element: <Close_rfq />,
  },
  {
    path: "drafts",
    element: <Drafts />,
  },
  {
    path: "drafts/:draft_id",
    element: <Draft_details />,
  },
  {
    path: "quotations",
    element: <Quotes_Page />,
    children: [
      {
        index: true,
        element: <Quotations />,
      },
      {
        path: ":fileid",
        element: <Quote_Info />,
      },
      {
        path: ":fileid/order",
        element: <CreateOrder />,
      },
    ],
  },
  {
    path: "invoices",
    element: <Invoices />,
    children: [
      {
        index: true,
        element: <Invoice_list_page />,
      },
      {
        path: ":invoice_id",
        element: <Invoice_det />,
      },
    ],
  },
  {
    path: "orders",
    element: <Orders />,
    children: [
      {
        index: true,
        element: <Orders_list_page />,
      },
      {
        path: ":order_id",
        element: <Order_Details />,
      },
    ],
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
    path: "settings",
    element: <Settings />,
  },
  {
    path: "create-rfq",
    element: <Create_RFQ />,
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
