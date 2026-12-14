import { useEffect, useState } from "react";
import { FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { fetchUser } from "../../../api/auth/login";
import Loader from "../../../components/general/loader";
import { useAuth } from "../../../context/useAuth";
import "./css/profile.css";

const Profile = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState({});
  const [loading, setLoading] = useState(false);
  const handleLogout = async () => {
    setLoading(true);
    const response = await logout();
    console.log(response);
    toast.success(response);
    navigate("/", { replace: true });
  };
  useEffect(() => {
    const fetchUserInfo = async () => {
      const data = await fetchUser();
      setUserInfo(data);
    };
    fetchUserInfo();
  }, []);
  const first_name = userInfo?.first_name ?? "";
  const last_name = userInfo?.last_name ?? "";
  const username = userInfo?.username ?? "Guest";
  const email = userInfo?.email ?? "";
  const role = userInfo?.role ?? "";
  const country = "Kenya";
  const city = "Nairobi";
  const address = "Dagoretti Corner";
  const phone = "0702125404";
  return (
    <div className="profile-page">
      <div className="profile-container">
        <h2>Profile</h2>
        <div>
          <p>Username: {username}</p>
          {first_name && last_name && (
            <p>
              Full Name: {first_name} {last_name}
            </p>
          )}
          {email && <p>Email address: {email}</p>}
          <p>Phone Number: {phone}</p>
          <p>Role: {role}</p>
        </div>
      </div>
      <div className="contact-location">
        <h3>Contact & location</h3>
        <div>
          <p>Country: {country}</p>
          <p>City: {city}</p>
          <p>Physical address: {address}</p>
        </div>
      </div>
      <div className="contact-method">
        <h4>Preferred Method of Contact</h4>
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
      </div>
      <p>
        <em>Account created date:</em> {"12-May-2026 03:00pm"}
      </p>
      <div className="logout">
        <FiLogOut size={20} />
        <span onClick={handleLogout}>Logout</span>
      </div>
      {loading && <Loader />}
    </div>
  );
};

export default Profile;
