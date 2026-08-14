import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import Loader from "../../api/loader";
import { useAuth } from "../../context/useAuth";
import "./css/login.css";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formdata, setFormdata] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    email: "",
    password: "",
    non_field_errors: "",
  });

  const handleChange = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value,
    });
    setErrors({
      ...errors,
      [e.target.name]: "",
      non_field_errors: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) return;
    setLoading(true);
    try {
      await login(formdata.username, formdata.password);
    } catch (error) {
      toast.error(error.response?.data?.detail || "Login Failed");
      // navigate("/check-email");
    } finally {
      setLoading(false);
    }
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formdata.username) {
      newErrors.username = "Username is required";
    }
    if (!formdata.password) {
      newErrors.password = "Password is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length > 0;
  };
  return (
    <div className="login">
      <h1>Hi, Welcome back!</h1>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="login-info">
          <div>
            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleChange}
              value={formdata.username}
            />
            {errors?.username && <p className="error">{errors.username}</p>}
          </div>

          <div>
            <div className="div-password">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formdata.password}
                onChange={handleChange}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <FiEyeOff color="var(--text)" />
                ) : (
                  <FiEye color="var(--text)" />
                )}
              </button>
            </div>

            <div>
              {errors.password ? (
                <p className="error">{errors.password}</p>
              ) : (
                <p className="error">{errors.non_field_errors}</p>
              )}
            </div>
          </div>
        </div>
        <Link className="forgot-password" to="/forgot-password">
          Forgot Password
        </Link>
        <div className="buttons">
          <button type="button" onClick={() => navigate("/home")}>
            Home
          </button>
          <button type="submit">Sign In</button>
        </div>
        <p>Don't have an account, </p>
        <Link to="/signup"> create account</Link>
      </form>
      {loading && <Loader />}
    </div>
  );
};

export default Login;
