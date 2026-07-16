import { lazy } from "react";
const ClientDashboard = lazy(
  () => import("../pages/Dashboard/Client/clientDashboard"),
);
const SupplierDashboard = lazy(
  () => import("../pages/Dashboard/Supplier/supplierDashboard"),
);

import { createBrowserRouter } from "react-router";
import ProtectedRoleRoutes from "../components/Dashboard/protected_role_route";
import RootRedirect from "../components/Dashboard/root_redirect";

import { client_routes } from "./client_routes";
import { public_routes } from "./public_routes";
import { supplier_routes } from "./supplier_routes";
const NotFound = lazy(() => import("../pages/basic/notFound"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRedirect />,
  },
  ...public_routes,

  // PROTECTED DASHBOARD
  {
    path: "/dashboard/client",
    element: <ProtectedRoleRoutes allowedRoles={["client"]} />,
    children: [
      {
        element: <ClientDashboard />,
        children: client_routes,
      },
    ],
  },
  {
    path: "/dashboard/supplier",
    element: <ProtectedRoleRoutes allowedRoles={["supplier"]} />,
    children: [
      {
        element: <SupplierDashboard />,
        children: supplier_routes,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
