import { useMutation } from "@tanstack/react-query";
import API from "../api";
import { toast } from "react-toastify";

const user_info = async (payload) => {
  const response = await API.post("", payload);
  return response.data;
};

export const useUserInfo = () => {
  return useMutation({
    mutationFn: (payload) => user_info(payload),
    onSuccess: () => toast.success("User Info saved"),
    onError: (error) => toast.error(error?.response?.data),
  });
};
