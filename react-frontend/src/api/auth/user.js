import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import API from "../api";

const update_user_info = async (payload) => {
  const response = await API.patch("api/user-info/", payload);
  return response.data;
};

export const useUpdateUserInfo = () => {
  return useMutation({
    mutationFn: (payload) => update_user_info(payload),
    onSuccess: () => toast.success("User Info saved"),
    onError: (error) => toast.error(error?.response?.data),
  });
};
