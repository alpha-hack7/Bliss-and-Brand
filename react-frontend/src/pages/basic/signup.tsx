import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link, Outlet, useNavigate, useOutletContext } from "react-router";
import { toast } from "react-toastify";
import Loader from "../../components/general/loader";
import { useAuth } from "../../context/useAuth";
import { validateFormData } from "../../utils/validate_form";
import "./css/signup.css";

export const Choose_Role = () => {
  const navigate = useNavigate();
  const { formdata, handleChange } = useOutletContext();
  const [role_error, setRoleError] = useState("");
  const validateRole = () => {
    if (!formdata.role) {
      setRoleError("Please select one of the two roles");
    } else {
      navigate("user-info");
    }
  };

  return (
    <>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>
        Glad you're joining us!
      </h2>
      <h4 style={{ marginBottom: "1rem" }}>Choose your role: </h4>

      <div className="role-signup-container">
        <div className="role-signup">
          <div className="client">
            <section>
              <h3>Client</h3>
              <p>Looking for someone to supply my requested products</p>
            </section>
            <input
              type="radio"
              name="role"
              value="client"
              onChange={handleChange}
              checked={formdata.role === "client"}
            />
          </div>
          <div className="supplier">
            <section>
              <h3>Supplier</h3>
              <p>Have access to products. Looking for a client to supply to.</p>
            </section>
            <input
              type="radio"
              name="role"
              value="supplier"
              onChange={handleChange}
              checked={formdata.role === "supplier"}
            />
          </div>
        </div>
        {role_error && (
          <p className="error" style={{}}>
            {role_error}
          </p>
        )}
        <div className="buttons">
          <button type="button" onClick={() => navigate("/home")}>
            Home
          </button>
          <button type="button" onClick={validateRole}>
            Next
          </button>
        </div>
      </div>
    </>
  );
};
export const Enter_User_Info = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const { formdata, handleChange, errors } = useOutletContext();
  return (
    <div className="signup-info">
      <h2>Personal Information</h2>
      <div className="personal-info">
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
      </div>
      <div className="buttons">
        <button type="button" onClick={() => navigate(-1)}>
          Back
        </button>
        <button type="submit">Sign Up</button>
      </div>
    </div>
  );
};
interface SignupProps {
  username: string;
  email: string;
  password: string;
  confirm_password: string;
  role: string;
}
const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});
  const [formdata, setFormdata] = useState<SignupProps>({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
    role: "",
  });

  // Save value changes as the user types
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    const form_info = {
      username: formdata.username,
      email: formdata.email,
      password: formdata.password,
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
      <form onSubmit={handleSubmit} className="signup-form">
        <Outlet
          context={{
            formdata,
            handleChange,
            errors,
          }}
        />

        <p>Already have an account,</p>
        <Link to="/login"> Login</Link>
      </form>
      {loading && <Loader />}
    </div>
  );
};

export default Signup;
