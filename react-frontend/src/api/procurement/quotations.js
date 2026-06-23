import { useQuery } from "@tanstack/react-query";
import API from "../api";
import { toast } from "react-toastify";

export const submit_quotation = async (form_data, data, id) => {
  const response = await API.post(`procurement/rfq/${id}/application/`, {
    form_data,
    ...data,
  });
  return response.data;
};

export const reject_quotation = async (id) => {
  const response = await API.patch(
    `procurement/quotations/my/${id}/reject/`,
    {},
  );
  return response.data;
};
export const accept_quotation = async (id) => {
  const response = await API.patch(
    `procurement/quotations/my/${id}/accept/`,
    {},
  );
  return response.data;
};

export const single_quotation = async (id) => {
  const { data } = await API.get(`procurement/quotations/my/${id}/`);
  return data;
};

export const supplier_quotations = async () => {
  const { data } = await API.get("procurement/quotations/supplier/my/");
  return data;
};
export const client_quotations = async (url) => {
  const { data } = await API.get(url);
  return data;
};

export const useSupplierQuotations = () => {
  return useQuery({
    queryKey: ["quotation"],
    queryFn: supplier_quotations,
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });
};
export const useClientQuotations = (
  url = "procurement/quotations/client/my/",
) => {
  return useQuery({
    queryKey: ["quotation", url],
    queryFn: () => client_quotations(url),
    placeholderData: (previousData) => previousData,
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });
};
export const useSingleQuotation = (id) => {
  return useQuery({
    queryKey: ["single-quote", id],
    queryFn: () => single_quotation(id),
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });
};
