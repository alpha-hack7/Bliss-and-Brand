// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import About from "./pages/basic/about";
import Contact from "./pages/basic/contact";
import Home from "./pages/basic/home";
import Industries from "./pages/basic/industries";
import NotFound from "./pages/basic/notFound";

import Login from "./pages/basic/login";
import Signup from "./pages/basic/signup";

import ClientDashboard from "./pages/Dashboard/Client/clientDashboard";
import SupplierDashboard from "./pages/Dashboard/Supplier/supplierDashboard";

import C_Dashboard from "./pages/Dashboard/Client/C_Dashboard";
import Invoices from "./pages/Dashboard/Client/Invoices";
import Orders from "./pages/Dashboard/Client/Orders";
import Quotations from "./pages/Dashboard/Client/Quotations";
import Settings from "./pages/Dashboard/General/Settings";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router";
import { ToastContainer } from "react-toastify";
import ProtectedRoleRoutes from "./components/Dashboard/protected_role_route";
import PublicRoute from "./components/Dashboard/public_route";
import RootRedirect from "./components/Dashboard/root_redirect";
import { AuthProvider } from "./context/AuthProvider";
import Close_rfq from "./pages/Dashboard/Client/close-rfq";
import CreateOrder from "./pages/Dashboard/Client/create_order";
import Create_RFQ from "./pages/Dashboard/Client/create_RFQ";
import Draft_details from "./pages/Dashboard/Client/draft_details";
import Drafts from "./pages/Dashboard/Client/drafts";
import Invoice_det from "./pages/Dashboard/Client/Invoice_det";
import Invoice_list_page from "./pages/Dashboard/Client/Invoice_list_page";
import Order_Details from "./pages/Dashboard/Client/Order_Details";
import Orders_list_page from "./pages/Dashboard/Client/orders_list_page";
import Profile from "./pages/Dashboard/Client/Profile";
import Quote_Info from "./pages/Dashboard/Client/Quotes_Info";
import Quotes_Page from "./pages/Dashboard/Client/Quotes_Page";
import Quote_Details from "./pages/Dashboard/Supplier/Quote_Details";
import Quote_Page from "./pages/Dashboard/Supplier/Quote_Page";
import Quote_List from "./pages/Dashboard/Supplier/QuoteList";
import RFQ_List from "./pages/Dashboard/Supplier/RFQ_List";
import S_Dashboard from "./pages/Dashboard/Supplier/S_Dashboard";
import SubmitQuotation from "./pages/Dashboard/Supplier/SubmitQuotation";

import Apply_rfq from "./pages/Dashboard/Supplier/apply_rfq";
import Create_invoice from "./pages/Dashboard/Supplier/create_invoice";
import Invoice_Details from "./pages/Dashboard/Supplier/Invoice_details";
import Invoice_Page from "./pages/Dashboard/Supplier/Invoice_Page";
import Invoice_List from "./pages/Dashboard/Supplier/Invoices_list";
import Order_Info from "./pages/Dashboard/Supplier/Order_Info";
import Order_Page from "./pages/Dashboard/Supplier/Order_Page";
import RFQ_Layout from "./pages/Dashboard/Supplier/RFQ_Layout";

import { ThemeProvider } from "./context/ThemeProvider";
import { ForgotPassword, ResetPassword } from "./pages/basic/forgot_password";
import Verify_email, {
  Check_Email,
  Resend_Email_Verification,
} from "./pages/basic/verify_email";
import My_Messages from "./pages/Dashboard/General/My_messages";
import MessageClient from "./pages/Dashboard/Supplier/MessageClient";

// Messages
import Blogs from "./pages/basic/blogs";
import { ChatWindow } from "./pages/Dashboard/General/ChatWindow";
import { ConversationsList } from "./pages/Dashboard/General/ConversationsList";
import Notifications from "./pages/Dashboard/General/Notifications";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRedirect />,
  },
  // PUBLIC INFORMATION SITES
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/industries",
    element: <Industries />,
  },
  {
    path: "/blogs",
    element: <Blogs />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },

  //AUTH PAGES (GUEST ONLY)
  {
    path: "/login",
    element: (
      <PublicRoute>
        <Login />
      </PublicRoute>
    ),
  },
  {
    path: "/signup",
    element: (
      <PublicRoute>
        <Signup />
      </PublicRoute>
    ),
  },
  {
    path: "/check-email",
    element: <Check_Email />,
  },
  {
    path: "/check-email/resend-verification",
    element: <Resend_Email_Verification />,
  },
  {
    path: "/verify-email",
    element: <Verify_email />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/reset-password/:uid/:token",
    element: <ResetPassword />,
  },

  // PROTECTED DASHBOARD
  {
    path: "/dashboard/client",
    element: <ProtectedRoleRoutes allowedRoles={["client"]} />,
    children: [
      {
        element: <ClientDashboard />,
        children: [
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
        ],
      },
    ],
  },

  {
    path: "/dashboard/supplier",
    element: <ProtectedRoleRoutes allowedRoles={["supplier"]} />,
    children: [
      {
        element: <SupplierDashboard />,
        children: [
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
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

const queryClient = new QueryClient();
createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <ThemeProvider>
        <RouterProvider router={router} />
        <ToastContainer />
      </ThemeProvider>
    </AuthProvider>
  </QueryClientProvider>,
);
