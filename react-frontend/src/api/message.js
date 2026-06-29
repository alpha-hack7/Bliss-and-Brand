import { useQuery } from "@tanstack/react-query";
import API from "./api";

export const create_conversation = async (payload) => {
  const response = await API.post("message/", payload);
  return response.data;
};

export const send_message = async (payload, id) => {
  const { data } = await API.post(`message/conversations/${id}/send/`, payload);
  return data;
};

const all_conversations = async () => {
  const { data } = await API.get("message/conversations/");
  return data;
};
const single_conversations = async (id) => {
  const { data } = await API.get(`message/conversations/${id}`);
  return data;
};

export const useSingleConversations = (id) => {
  return useQuery({
    queryKey: ["conversations", id],
    queryFn: () => single_conversations(id),
    enabled: !!id,
    refetchInterval: id ? 1000 : false,
    refetchIntervalInBackground: false,
  });
};
export const useConversations = () => {
  return useQuery({
    queryKey: ["conversations"],
    queryFn: all_conversations,
  });
};
