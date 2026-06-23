import API from "../api";
// import { useAuth } from "../../context/useAuth";

// JWT only returns access and refresponseh tokens which i have stored in localStorage
export const loginUser = async (username, password) => {
  const response = await API.post("api/token/", {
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
  const response = await API.post("auth/request-password-reset/", { email });
  return response.data;
};
export const resetPassword = async ({ uid, token, password }) => {
  const response = await API.post("auth/reset-password-confirm/", {
    uid,
    token,
    password,
  });
  return response.data;
};
