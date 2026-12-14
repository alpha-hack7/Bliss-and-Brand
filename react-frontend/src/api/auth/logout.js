import API from "../api";

export const logOutUser = async () => {
  try {
    const response = await API.post("api/logout/", {
      refresh: localStorage.getItem("refresh"),
    });
    return response.data.message;
  } catch (error) {
    console.log("Logout request failed: ", error);
  }
};
