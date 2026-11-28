import API from "./api";

export const contact_form_message = async (payload) => {
  const formData = new FormData();
  formData.append("access_key", "65c1bb6d-21e6-4830-a101-45da83dfd78f");
  formData.append("name", payload.name);
  formData.append("email", payload.email);
  formData.append("message", payload.message);
  const response = await API.post("https://api.web3forms.com/submit", formData);
  return response.data;
};
