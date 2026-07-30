import API from "../api";
import publicApi from "../publicApi";

// JWT only returns access and refresh tokens which i have stored in localStorage
export const loginUser = async (username, password) => {
  const response = await publicApi.post("api/token/", {
    username,
    password,
  });

  return response.data;
};

export const fetchUser = async () => {
  const response = await API.get("api/me/");
  return response.data;
};

export const forgotPassword = async (email) => {
  const response = await publicApi.post("auth/request-password-reset/", {
    email,
  });
  return response.data;
};
export const resetPassword = async ({ uid, token, password }) => {
  const response = await publicApi.post("auth/reset-password-confirm/", {
    uid,
    token,
    password,
  });
  return response.data;
};
