import API from "../api";

export const logOutUser = async () => {
  try {
    await API.post("api/logout/", {
      refresh: localStorage.getItem("refresh"),
    });
  } catch (error) {
    console.log("Logout request failed: ", error);
  }
};
