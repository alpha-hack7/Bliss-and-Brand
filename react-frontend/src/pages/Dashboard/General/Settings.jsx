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
  const [notifications, setNotifications] = useState({
    emailnotify: true,
    rfqupdate: true,
    invoicealert: true,
  });
  const [deliveryAddress, setDeliveryAddress] = useState("");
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
    console.log("Notifications: ", notifications);
    console.log("Delivery Address: ", deliveryAddress);
    console.log("User Info: ", userInfo);
  };

  return (
    <form className="settings" onSubmit={saveChanges}>
      <div className="settings-container">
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
        <h3>Profile Information</h3>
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
        <p>Phone</p>
        <input
          type="text"
          placeholder="Telephone Number"
          name="phone"
          value={userInfo.phone}
          onChange={handleChange}
        />
        <div className="settings-notifications">
          <h3>Notifications</h3>
          <div className="input-group">
            <p>Email notifications</p>
            <div className="radio-group">
              <div>
                <input
                  type="radio"
                  name="emailnotify"
                  value="true"
                  onChange={(e) =>
                    setNotifications((prev) => ({
                      ...prev,
                      [e.target.name]: e.target.value === "true",
                    }))
                  }
                  defaultChecked
                />
                <span>ON</span>
              </div>
              <div>
                <input
                  type="radio"
                  name="emailnotify"
                  value="false"
                  onChange={(e) =>
                    setNotifications((prev) => ({
                      ...prev,
                      [e.target.name]: e.target.value === "true",
                    }))
                  }
                />
                <span>OFF</span>
              </div>
            </div>
          </div>
          <div className="input-group">
            <p>RFQ Updates</p>
            <div className="radio-group">
              <div>
                <input
                  type="radio"
                  name="rfqupdate"
                  value="true"
                  onChange={(e) =>
                    setNotifications((prev) => ({
                      ...prev,
                      [e.target.name]: e.target.value === "true",
                    }))
                  }
                  defaultChecked
                />
                <span>ON</span>
              </div>
              <div>
                <input
                  type="radio"
                  name="rfqupdate"
                  value="false"
                  onChange={(e) =>
                    setNotifications((prev) => ({
                      ...prev,
                      [e.target.name]: e.target.value === "true",
                    }))
                  }
                />
                <span>OFF</span>
              </div>
            </div>
          </div>
          <div className="input-group">
            <p>Invoice/order alerts</p>
            <div className="radio-group">
              <div>
                <input
                  type="radio"
                  name="invoicealert"
                  value="true"
                  onChange={(e) =>
                    setNotifications((prev) => ({
                      ...prev,
                      [e.target.name]: e.target.value === "true",
                    }))
                  }
                  defaultChecked
                />
                <span>ON</span>
              </div>
              <div>
                <input
                  type="radio"
                  name="invoicealert"
                  value="false"
                  onChange={(e) =>
                    setNotifications((prev) => ({
                      ...prev,
                      [e.target.name]: e.target.value === "true",
                    }))
                  }
                />
                <span>OFF</span>
              </div>
            </div>
          </div>
        </div>
        <div className="business-settings">
          <h3>Business Settings</h3>
          <p>delivery address</p>
          <input
            type="text"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            placeholder="Set default delivery location. Can change in rfq"
          />
        </div>
      </div>
      <button
        className="save-changes"
        type="submit"
        disabled={update_user.isPending}
      >
        {update_user.isPending ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
};

export default Settings;
