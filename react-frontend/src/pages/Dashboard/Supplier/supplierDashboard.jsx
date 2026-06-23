import { Sidebar } from "../../../components/Dashboard/Sidebar";
import { D_Navbar } from "../../../components/general/Navbar";
import { Outlet } from "react-router-dom";
import "./css/supplierDashboard.css";

const SupplierDashboard = () => {
  const number_notifications = 12;
  const module = "supplier";
  return (
    <>
      <D_Navbar
        number={number_notifications}
        notification_link="/dashboard/supplier/notifications"
        profile_link="/dashboard/supplier/profile"
      />
      <div className="supplier-dashboard">
        <Sidebar />
        <div className="main-content">
          <Outlet context={{ module }} />
        </div>
      </div>
    </>
  );
};

export default SupplierDashboard;
