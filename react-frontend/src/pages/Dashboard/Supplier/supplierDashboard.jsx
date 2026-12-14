import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { toast } from "react-toastify";
import { useNotifications } from "../../../api/notifications";
import { Sidebar } from "../../../components/Dashboard/Sidebar";
import Loader from "../../../components/general/loader";
import { D_Navbar } from "../../../components/general/Navbar";
import "./css/supplierDashboard.css";

const SupplierDashboard = () => {
  const { data, isLoading, error } = useNotifications();
  useEffect(() => {
    if (error) {
      toast.error(error.message);
    }
  }, [error]);
  if (isLoading) return <Loader />;
  const count = data?.notifications_count ?? 0;
  const module = "supplier";
  return (
    <>
      <D_Navbar
        number={count}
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
