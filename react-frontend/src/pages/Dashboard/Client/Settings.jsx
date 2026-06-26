import { useEffect, useState } from "react";
import { fetchUser } from "../../../api/auth/login";
import { useUpdateUserInfo } from "../../../api/auth/user";
import "./css/settings.css";

const Settings = () => {
  const update_user = useUpdateUserInfo();
  const [userInfo, setUserInfo] = useState({
    username: "",
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    role: "",
  });
  useEffect(() => {
    const fetchUserInfo = async () => {
      const data = await fetchUser();
      setUserInfo(data);
    };
    fetchUserInfo();
  }, []);
  const handleChange = (e) => {
    setUserInfo((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const saveChanges = async (e) => {
    e.preventDefault();
    try {
      await update_user.mutateAsync(userInfo);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <form className="settings" onSubmit={saveChanges}>
      <div>
        <h2>Account Settings</h2>
        <p>Username</p>{" "}
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={userInfo.username}
          onChange={handleChange}
        />
        <p>email</p>{" "}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={userInfo.email}
          onChange={handleChange}
          disabled
        />
        <p>Role</p>
        <input type="text" value={userInfo.role} disabled />
        <div className="password-change">
          <p>Password Change</p>
          <input type="password" placeholder="Old Password" />
          <input type="password" placeholder="New Password" />
          <input type="password" placeholder="Confirm New Password" />
        </div>
        <h3>profile picture</h3>
        <p>First name</p>
        <input
          type="text"
          name="first_name"
          value={userInfo.first_name}
          onChange={handleChange}
        />
        <p>Last name</p>
        <input
          type="text"
          name="last_name"
          value={userInfo.last_name}
          onChange={handleChange}
        />
        <p>phone</p>
        <input
          type="text"
          placeholder="Telephone Number"
          name="phone"
          value={userInfo.phone}
          onChange={handleChange}
        />
        <h2>Notifications</h2>
        <div className="settings-notifications">
          <div>
            <p>Email notifications</p>
            <input type="radio" name="emailnotify" value="on" defaultChecked />
            <span>ON</span>
            <input type="radio" name="emailnotify" value="off" />
            <span>OFF</span>
          </div>
          <div>
            <p>RFQ Updates</p>
            <input type="radio" name="rfqupdate" value="on" defaultChecked />
            <span>ON</span>
            <input type="radio" name="rfqupdate" value="off" />
            <span>OFF</span>
          </div>
          <div>
            <p>Invoice/order alerts</p>
            <input type="radio" name="invoicealert" value="on" defaultChecked />
            <span>ON</span>
            <input type="radio" name="invoicealert" value="off" />
            <span>OFF</span>
          </div>
        </div>
        <h2>Business Settings</h2>
        <p>delivery address</p>
        <input
          type="text"
          placeholder="Set default delivery location. Can change in rfq"
        />
      </div>
      <div className="buttons">
        <button type="reset">Discard Changes</button>
        <button type="submit" disabled={update_user.isPending}>
          {update_user.isPending ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
};

export default Settings;
