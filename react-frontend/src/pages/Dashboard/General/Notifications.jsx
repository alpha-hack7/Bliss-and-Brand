import { useEffect } from "react";
import { FiCheckCircle, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  delete_notification,
  mark_all_notification_read,
  mark_notification_read,
  useNotifications,
} from "../../../api/notifications";
import Loader from "../../../components/general/loader.jsx";
import { formatDate } from "../../../utils/format.js";
import "./css/notifications.css";

const Notifications = () => {
  const { data, isLoading, error, refetch } = useNotifications();
  useEffect(() => {
    if (error) {
      toast.error(error.message || "Something went Wrong");
    }
  }, [error]);
  if (isLoading) return <Loader />;
  const notifications = data?.notifications ?? [];
  const markAllAsRead = async () => {
    try {
      await mark_all_notification_read();
      await refetch();
    } catch (error) {
      toast.error(error.message || "Failed to mark all as read");
    }
  };
  const deleteNotification = async (id) => {
    try {
      await delete_notification(id);
      await refetch();
    } catch (error) {
      toast.error(error.message || "Failed to delete notification");
    }
  };
  const readNotification = async (id) => {
    try {
      await mark_notification_read(id);
      await refetch();
    } catch (error) {
      toast.error(error.message || "Failed to read notification");
    }
  };
  return (
    <div>
      <h2>Notifications</h2>
      {notifications.length > 0 && (
        <div onClick={markAllAsRead} className="mark-all-read">
          <FiCheckCircle /> Mark all as read
        </div>
      )}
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
                  <Link
                    to={notification.link}
                    onClick={() => readNotification(notification.id)}
                  >
                    Click to view
                  </Link>
                  <small>{formatDate(notification.created_at)}</small>
                </div>
                <FiTrash2
                  onClick={() => deleteNotification(notification.id)}
                  className="delete-icon"
                />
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
