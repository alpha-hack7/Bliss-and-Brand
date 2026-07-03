import { useQuery } from "@tanstack/react-query";
import API from "./api";

const all_notifications = async () => {
  const response = await API.get("notifications/");
  return response.data;
};
export const mark_notification_read = async (id) => {
  const response = await API.patch(`notifications/${id}/read/`);
  return response.data;
};
export const mark_all_notification_read = async () => {
  const response = await API.patch("notifications/read-all/");
  return response.data;
};
export const delete_notification = async (id) => {
  const response = await API.delete(`notifications/${id}/delete/`);
  return response.data;
};

export const useNotifications = () => {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: all_notifications,
  });
};
