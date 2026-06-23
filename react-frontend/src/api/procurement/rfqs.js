import { toast } from "react-toastify";
import API from "../api";
import { useQuery } from "@tanstack/react-query";

export const all_rfqs = async () => {
  const response = await API.get("procurement/rfq/all/");
  return response.data;
};

export const single_rfq = async (id) => {
  const { data } = await API.get(`procurement/rfq/${id}/`);
  return data;
};

export const create_rfq = async (data) => {
  const response = await API.post("procurement/rfq/", data);
  return response.data;
};

export const upload_rfq_attachments = async (files) => {
  const { data } = await API.post(`procurement/rfq/attachments/`, files);
  return data;
};
export const close_rfq = async (id) => {
  const response = await API.patch(`procurement/rfq/${id}/close/`, {});
  return response.data;
};
export const cancel_rfq = async (id) => {
  const response = await API.patch(`procurement/rfq/${id}/cancel/`, {});
  return response.data;
};
export const open_rfq = async (id) => {
  const response = await API.patch(`procurement/rfq/${id}/open/`, {});
  return response.data;
};
export const rfq_drafts = async () => {
  const { data } = await API.get("procurement/rfq/drafts/");
  return data;
};

export const client_rfqs = async (url) => {
  const response = await API.get(url);
  return response.data;
};
export const useClientRfqs = (url = "procurement/rfq/my/") => {
  return useQuery({
    queryKey: ["client_rfqs", url],
    queryFn: () => client_rfqs(url),
    placeholderData: (previousData) => previousData,
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });
};
export const useRfqs = () => {
  return useQuery({
    queryKey: ["rfqs"],
    queryFn: all_rfqs,
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });
};
export const useSingleRfq = (rfqid) => {
  return useQuery({
    queryKey: ["rfq", rfqid],
    queryFn: () => single_rfq(rfqid),
    enabled: !!rfqid,
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });
};
export const useRfqDrafts = () => {
  return useQuery({
    queryKey: ["rfq"],
    queryFn: rfq_drafts,
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });
};
