import publicApi from "../publicApi";

export const registerUser = async (data) => {
  const response = await publicApi.post("api/auth/registration/", data);
  return response.data;
};

export const verifyEmail = async (key) => {
  const response = await publicApi.post("api/auth/registration/verify-email/", {
    key,
  });
  return response.data;
};
export const resendVerificationEmail = async (email) => {
  const response = await publicApi.post("auth/resend-verification/", { email });
  return response.data;
};
