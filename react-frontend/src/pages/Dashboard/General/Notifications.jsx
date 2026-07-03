import { useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../../api/loader";
import { useNotifications } from "../../../api/notifications";
import { formatDate } from "../../../components/general/format";
import "./css/notifications.css";

const Notifications = () => {
  const { data, isLoading, error } = useNotifications();
  useEffect(() => {
    if (error) {
      toast.error(error.message || "Something went Wrong");
    }
  }, [error]);
  if (isLoading) return <Loader />;
  const notifications = data?.notifications ?? [];
  return (
    <div>
      <h2>Notifications</h2>
      <div className="all-notifications">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <div key={notification.id} className="notification">
              <div
                className={`notification-icon ${notification.notification_type}`}
              ></div>
              <div className="notification-content">
                <h3>{notification.title}</h3>
                <p>{notification.message}</p>
                <div className="notification-info">
                  <Link to={notification.link}>Click to view</Link>
                  <small>{formatDate(notification.created_at)}</small>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No Notifications received</p>
        )}
      </div>
    </div>
  );
};

export default Notifications;
