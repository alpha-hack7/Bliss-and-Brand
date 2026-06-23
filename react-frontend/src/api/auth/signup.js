import API from "../api";

export const registerUser = async (data) => {
  const response = await API.post("api/auth/registration/", data);
  return response.data;
};

export const verifyEmail = async (key) => {
  const response = await API.post("api/auth/registration/verify-email/", {
    key,
  });
  return response.data;
};
export const resendVerificationEmail = async (email) => {
  const response = await API.post("auth/resend-verification/", { email });
  return response.data;
};
