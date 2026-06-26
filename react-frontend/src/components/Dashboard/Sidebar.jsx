import { Fragment, useState } from "react";
import {
  FiChevronsLeft,
  FiChevronsRight,
  FiCreditCard,
  FiDollarSign,
  FiEdit,
  FiFileText,
  FiGrid,
  FiMessageCircle,
  FiSettings,
  FiShoppingBag,
} from "react-icons/fi";
import { useNavigate } from "react-router";

import { useAuth } from "../../context/useAuth";
import "./css/sidebar.css";

export const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const clientLinks = [
    {
      id: 1,
      label: "Dashboard",
      to: "/dashboard/client",
      icon: <FiGrid color="var(--text)" />,
    },
    {
      id: 2,
      label: "Drafts",
      to: "/dashboard/client/drafts",
      icon: <FiEdit color="var(--text)" />,
    },
    {
      id: 3,
      label: "Quotations",
      to: "/dashboard/client/quotations",
      icon: <FiFileText color="var(--text)" />,
    },
    {
      id: 4,
      label: "Invoices",
      to: "/dashboard/client/invoices",
      icon: <FiDollarSign color="var(--text)" />,
    },
    {
      id: 5,
      label: "Orders",
      to: "/dashboard/client/orders",
      icon: <FiShoppingBag color="var(--text)" />,
    },
    {
      id: 6,
      label: "Messages",
      to: "/dashboard/client/messages",
      icon: <FiMessageCircle color="var(--text)" />,
    },
    {
      id: 7,
      label: "Settings",
      to: "/dashboard/client/settings",
      icon: <FiSettings color="var(--text)" />,
    },
  ];
  const supplierLinks = [
    {
      id: 1,
      label: "Dashboard",
      to: "/dashboard/supplier",
      icon: <FiGrid color="var(--text)" />,
    },
    {
      id: 2,
      label: "Quotations",
      to: "/dashboard/supplier/quotations",
      icon: <FiFileText color="var(--text)" />,
    },
    {
      id: 3,
      label: "RFQs",
      to: "/dashboard/supplier/rfqs",
      icon: <FiCreditCard color="var(--text)" />,
    },
    {
      id: 4,
      label: "Orders",
      to: "/dashboard/supplier/order",
      icon: <FiShoppingBag color="var(--text)" />,
    },
    {
      id: 5,
      label: "Invoices",
      to: "/dashboard/supplier/invoices",
      icon: <FiDollarSign color="var(--text)" />,
    },
    {
      id: 6,
      label: "Messages",
      to: "/dashboard/supplier/messages",
      icon: <FiMessageCircle color="var(--text)" />,
    },

    {
      id: 7,
      label: "Settings",
      to: "/dashboard/supplier/settings",
      icon: <FiSettings color="var(--text)" />,
    },
  ];

  const Links = user?.role === "client" ? clientLinks : supplierLinks;

  const fullNav = (
    <div className="menu">
      {Links.map((link) => (
        <div onClick={() => navigate(link.to)} key={link.id}>
          <Fragment>{link.icon}</Fragment>
          <span>{link.label}</span>
        </div>
      ))}
    </div>
  );

  const iconsNav = (
    <div className="menu">
      {Links.map((link) => (
        <div onClick={() => navigate(link.to)} key={link.id}>
          <Fragment>{link.icon}</Fragment>
          <span className="tag">{link.label}</span>
        </div>
      ))}
    </div>
  );

  const toggleSidebar = () => {
    setOpen(!open);
  };
  return (
    <div className="dashboard-sidebar">
      {open ? <Fragment>{fullNav}</Fragment> : <Fragment>{iconsNav}</Fragment>}
      <button className="minimize-sidebar" onClick={toggleSidebar}>
        {open ? <FiChevronsLeft size={30} /> : <FiChevronsRight size={30} />}
      </button>
    </div>
  );
};
