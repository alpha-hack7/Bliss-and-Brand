import { useEffect } from "react";
import { Outlet } from "react-router";
import { toast } from "react-toastify";
import { useNotifications } from "../../../api/notifications";
import { Sidebar } from "../../../components/Dashboard/Sidebar";
import Loader from "../../../components/general/loader";
import { D_Navbar } from "../../../components/general/Navbar";
import "./css/clientDashboard.css";

const ClientDashboard = () => {
  const { data, isLoading, error } = useNotifications();
  useEffect(() => {
    if (error) {
      toast.error(error.message);
    }
  }, [error]);
  if (isLoading) return <Loader />;
  const count = data?.notifications_count ?? 0;
  const module = "client";
  return (
    <>
      <D_Navbar
        number={count}
        notification_link="/dashboard/client/notifications"
        profile_link="/dashboard/client/profile"
      />
      <div className="client-dashboard">
        <Sidebar />
        <div className="main-content">
          <Outlet context={{ module }} />
        </div>
      </div>
    </>
  );
};

export default ClientDashboard;
