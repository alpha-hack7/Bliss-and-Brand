import { useState } from "react";
import { FiArrowLeftCircle, FiBell, FiMenu, FiUser, FiX } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router";
import Logo from "../../assets/general/bliss.png";
import "./css/navbar.css";
import { Theme } from "./theme";

export const BackArrow = () => {
  const navigate = useNavigate();
  return (
    <button className="back-arrow" onClick={() => navigate(-1)}>
      <FiArrowLeftCircle size={25} color="var(--accent-bg)" />
    </button>
  );
};

export const D_Navbar = ({ number, notification_link, profile_link }) => {
  const navigate = useNavigate();
  return (
    <div className="dash-nav">
      <BackArrow />
      <div className="user-clicks">
        <div
          className="notifications"
          onClick={() => navigate(notification_link)}
        >
          <FiBell color="white" size={30} />
          {number > 0 && <div className="num">{number}</div>}
        </div>
        <div className="profile" onClick={() => navigate(profile_link)}>
          <FiUser color="white" size={30} />
        </div>
        <Theme />
      </div>
    </div>
  );
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const openSidebar = () => {
    setOpen(!open);
  };

  const navigation = (
    <>
      <li>
        <NavLink to="/home" end>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/about">About</NavLink>
      </li>
      <li>
        <NavLink to="/industries">Industries</NavLink>
      </li>
      <li>
        <NavLink to="/contact">Contact Us</NavLink>
      </li>
      <li className="login-nav">
        <NavLink to="/login">Login</NavLink>
      </li>
      <li className="signup-nav">
        <NavLink to="/signup">Sign Up</NavLink>
      </li>
      <li className="theme">
        <Theme />
      </li>
    </>
  );
  return (
    <nav>
      <div>
        <img src={Logo} alt="logo" height={40} width={70} />
      </div>
      <div className="mobile-nav">
        <ul className={open ? "open" : "closed"}>{navigation}</ul>
      </div>
      <button className="menu-button" onClick={openSidebar}>
        {open ? (
          <FiX size={20} color="var(--text)" />
        ) : (
          <FiMenu size={20} color="var(--text)" />
        )}
      </button>
      <div className="lap-nav">
        <ul>{navigation}</ul>
      </div>
    </nav>
  );
};

export default Navbar;
