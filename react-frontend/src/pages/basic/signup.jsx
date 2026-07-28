import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../api/loader";
import { validateFormData } from "../../components/general/validate_form";
import { useAuth } from "../../context/useAuth";
import "./css/signup.css";

const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [errors, setErrors] = useState({});
  const [formdata, setFormdata] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
    role: "",
  });

  // Save value changes as the user types
  const handleChange = (e) => {
    setFormdata((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setErrors((errors) => ({
      ...errors,
      [e.target.name]: undefined,
    }));
  };

  // Send user signup form data to backend API
  const handleSubmit = async (e) => {
    const form_info = {
      username: formdata.username,
      email: formdata.email,
      password1: formdata.password,
      password2: formdata.confirm_password,
      role: formdata.role,
    };
    e.preventDefault();

    let validation_errors = validateFormData(formdata);
    setErrors(validation_errors);

    if (Object.keys(validation_errors).length > 0) return;

    setErrors({});
    setLoading(true);
    try {
      const data = await signup(form_info);
      if (data.message) {
        toast.success(data.message);
      }
      navigate("/check-email", { state: { email: form_info.email } });
    } catch (error) {
      const err = error.message || "Something Went Wrong. Try again later.";
      toast.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup">
      <h1>Hello,</h1>
      <h1> Glad you're joining us!</h1>
      <form onSubmit={handleSubmit} className="signup-form">
        <div className="signup-info">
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
            <input
              type="text"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              value={formdata.email}
            />
            {errors?.email && <p className="error">{errors.email}</p>}
          </div>
          <div>
            <div className="div-password">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                onChange={handleChange}
                value={formdata.password}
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
            {errors?.password && <p className="error">{errors.password}</p>}
          </div>
          <div>
            <div className="div-password">
              <input
                type={showPassword2 ? "text" : "password"}
                name="confirm_password"
                placeholder="Confirm Password"
                onChange={handleChange}
                value={formdata.confirm_password}
              />
              <button
                type="button"
                onClick={() => setShowPassword2(!showPassword2)}
              >
                {showPassword2 ? (
                  <FiEyeOff color="var(--text)" />
                ) : (
                  <FiEye color="var(--text)" />
                )}
              </button>
            </div>
            {errors?.confirm_password && (
              <p className="error">{errors.confirm_password}</p>
            )}
          </div>
          <div className="role-signup-container">
            <div className="role-signup">
              <label htmlFor="client">
                <input
                  type="radio"
                  name="role"
                  value="client"
                  onChange={handleChange}
                  checked={formdata.role === "client"}
                />
                Client
              </label>
              <label htmlFor="supplier">
                <input
                  type="radio"
                  name="role"
                  value="supplier"
                  onChange={handleChange}
                  checked={formdata.role === "supplier"}
                />
                Supplier
              </label>
            </div>
            {errors?.role && <p className="error">{errors.role}</p>}
          </div>
        </div>
        <div className="buttons">
          <button type="button" onClick={() => navigate("/home")}>
            Home
          </button>
          <button type="submit">Sign Up</button>
        </div>
        <p>Already have an account,</p>
        <Link to="/login"> Login</Link>
      </form>
      {loading && <Loader />}
    </div>
  );
};

export default Signup;
