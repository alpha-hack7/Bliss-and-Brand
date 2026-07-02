import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { OrderKeys } from "../../queryKeys/orders_keys";
import API from "../api";

export const create_order = async (payload, id) => {
  const { data } = await API.post(
    `procurement/quotations/my/${id}/order/`,
    payload,
  );
  return data;
};
const client_orders = async () => {
  const { data } = await API.get("procurement/order/client/");
  return data;
};
const approved_client_orders = async (url) => {
  const { data } = await API.get(url);
  return data;
};

const supplier_orders = async () => {
  const { data } = await API.get("procurement/order/supplier/");
  return data;
};

const single_client_order = async (id) => {
  const { data } = await API.get(`procurement/order/client/${id}/`);
  return data;
};
const single_supplier_order = async (id) => {
  const { data } = await API.get(`procurement/order/supplier/${id}/`);
  return data;
};
export const approve_order = async (id) => {
  const { data } = await API.patch(
    `procurement/order/supplier/${id}/approve/`,
    {},
  );
  return data;
};
export const reject_order = async (id) => {
  const { data } = await API.patch(
    `procurement/order/supplier/${id}/reject/`,
    {},
  );
  return data;
};

export const getErrorMessage = (error, custom_error_message) => {
  return (
    error?.response?.data?.[0] ||
    error?.response?.data?.detail ||
    error?.response?.data?.error ||
    Object.values(error?.response?.data || {})[0]?.[0] || {
      custom_error_message,
    }
  );
};

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ payload, id }) => create_order(payload, id),
    onSuccess: () => {
      toast.success("Order Created");
      queryClient.invalidateQueries(OrderKeys.clientList());
      queryClient.invalidateQueries(OrderKeys.supplierList());
    },
  });
};
export const useRejectOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => reject_order(id),
    onSuccess: () => {
      toast.success("Order rejected");
      queryClient.invalidateQueries(OrderKeys.clientList());
      queryClient.invalidateQueries(OrderKeys.clientDetail());
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to Reject Order"));
    },
  });
};
export const useApproveOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => approve_order(id),
    onSuccess: () => {
      toast.success("Order approved");
      queryClient.invalidateQueries(OrderKeys.clientList());
      queryClient.invalidateQueries(OrderKeys.clientDetail());
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Failed to Approve Order"));
    },
  });
};
export const useClientOrders = () => {
  return useQuery({
    queryKey: OrderKeys.clientList(),
    queryFn: client_orders,
    onError: (error) => {
      toast.error(getErrorMessage(error, "Something went wrong"));
    },
  });
};
export const useApprovedClientOrders = (
  url = "procurement/order/client/approved/",
) => {
  return useQuery({
    queryKey: OrderKeys.clientList(),
    queryFn: () => approved_client_orders(url),
    placeholderData: (previousData) => previousData,
    onError: (error) => {
      toast.error(getErrorMessage(error, "Something went wrong"));
    },
  });
};
export const useSingleClientOrder = (id) => {
  return useQuery({
    queryKey: OrderKeys.clientDetail(id),
    queryFn: () => single_client_order(id),
    onError: (error) => {
      toast.error(getErrorMessage(error, "Something went wrong"));
    },
  });
};
export const useSingleSupplierOrder = (id) => {
  return useQuery({
    queryKey: OrderKeys.supplierDetail(id),
    queryFn: () => single_supplier_order(id),
    onError: (error) => {
      toast.error(getErrorMessage(error, "Something went wrong"));
    },
  });
};
export const useSupplierOrders = () => {
  return useQuery({
    queryKey: OrderKeys.supplierList(),
    queryFn: supplier_orders,
    onError: (error) => {
      toast.error(getErrorMessage(error, "Something went wrong"));
    },
  });
};
