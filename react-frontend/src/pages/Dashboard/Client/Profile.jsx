import { FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router";
import "./css/profile.css";
import { useAuth } from "../../../context/useAuth";
import { useEffect, useState } from "react";
import { fetchUser } from "../../../api/auth/login";

const Profile = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState({});
  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };
  useEffect(() => {
    const fetchUserInfo = async () => {
      const data = await fetchUser();
      setUserInfo(data);
    };
    fetchUserInfo();
  }, []);
  console.log(userInfo);
  const first_name = "";
  const last_name = "";
  const username = userInfo?.username ?? "Guest";
  const email = userInfo?.email ?? "";
  const role = userInfo?.role ?? "";
  const country = "Kenya";
  const city = "Nairobi";
  const address = "Dagoretti Corner";
  const phone = "0702125404";
  return (
    <div>
      <h2>Profile</h2>
      <p>Username: {username}</p>
      {first_name && last_name && (
        <p>
          Full Name: {first_name} {last_name}
        </p>
      )}
      {email && <p>Email address: {email}</p>}
      <p>Phone Number: {phone}</p>
      <p>Role: {role}</p>
      <h2>Contact & location</h2>
      <p>Country: {country}</p>
      <p>City: {city}</p>
      <p>Physical address (optional): {address}</p>
      <p>Preferred Method of Contact</p>
      <div className="p_method">
        <div>
          <input
            type="radio"
            name="contact-method"
            value="email"
            defaultChecked
          />
          <span>Email</span>
        </div>
        <div>
          <input type="radio" name="contact-method" value="phone" />
          <span>Phone</span>
        </div>
        <div>
          <input type="radio" name="contact-method" value="both" />
          <span>Both</span>
        </div>
      </div>
      <p>Account created date: {"12-May-2026 03:00pm"}</p>
      <div className="logout">
        <FiLogOut size={20} />
        <span onClick={handleLogout}>Logout</span>
      </div>
    </div>
  );
};

export default Profile;
