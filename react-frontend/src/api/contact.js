import API from "./api";

export const contact_form_message = async (payload) => {
  const response = await API.post("api/contact/", payload);
  return response.data;
};
