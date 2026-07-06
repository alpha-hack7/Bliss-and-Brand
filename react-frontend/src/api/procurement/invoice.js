import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { InvoiceKeys } from "../../queryKeys/invoice_keys";
import API from "../api";

const invoice = async (id) => {
  const { data } = await API.get(`procurement/order/${id}/invoice/`);
  return data;
};
const supplier_invoices = async () => {
  const { data } = await API.get("procurement/invoice/supplier/");
  return data;
};
const client_invoices = async (url) => {
  const { data } = await API.get(url);
  return data;
};
const create_invoice = async (payload, id) => {
  const { data } = await API.post(`procurement/order/${id}/invoice/`, payload);
  return data;
};
const single_invoice = async (id) => {
  const { data } = await API.get(`procurement/invoice/${id}`);
  return data;
};
// const invoices_filter = async (payload) => {
//   const { data } = await API.post("procurement/invoice/filter/", payload);
//   return data;
// };

export const useCreateInvoice = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ notes, order_id }) => create_invoice(notes, order_id),
    onSuccess: () => {
      toast.success("Invoice Sent Successfully!");
      queryClient.invalidateQueries(InvoiceKeys.list());
    },
    onError: (error) => toast.error(error?.response?.data),
  });
};

export const useInvoice = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => invoice(id),
    onSuccess: () => {
      toast.success("Invoice Fetched Successfully");
      queryClient.invalidateQueries(InvoiceKeys.detail(id));
    },
    onError: (error) =>
      toast.error(error?.response?.data?.error || "Invoice Fetch Failed"),
  });
};

export const useSupplierInvoices = () => {
  return useQuery({
    queryKey: InvoiceKeys.supplier(),
    queryFn: supplier_invoices,
    onError: (error) => toast.error(error?.response?.data),
  });
};
export const useClientInvoices = (url = "procurement/invoice/client/") => {
  return useQuery({
    queryKey: InvoiceKeys.client(),
    queryFn: () => client_invoices(url),
    placeholderData: (previousData) => previousData,
    onError: (error) => toast.error(error?.response?.data),
  });
};
export const useSingleInvoice = (id) => {
  return useQuery({
    queryKey: InvoiceKeys.detail(id),
    queryFn: () => single_invoice(id),
    onError: (error) => toast.error(error?.response?.data),
  });
};
