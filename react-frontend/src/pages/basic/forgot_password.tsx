import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { forgotPassword, resetPassword } from "../../api/auth/login";
import "./css/forgot-password.css";
export const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter email:");
      return;
    }
    try {
      const message = await forgotPassword(email);
      toast.success(message.message);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="forgot-password-container">
      <form onSubmit={handleSubmit} className="forgot-password-form">
        <h2>Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className="buttons">
          <button type="button" onClick={() => navigate("/login")}>
            Back
          </button>
          <button type="submit">Send Reset Link</button>
        </div>
      </form>
    </div>
  );
};

export const ResetPassword = () => {
  const navigate = useNavigate();
  const { uid, token } = useParams();
  const [password, setPassword] = useState("");
  const handleReset = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await resetPassword({
        uid,
        token,
        password,
      });
      toast.success("Password reset successful");
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleReset}>
      <h2>Reset Password</h2>

      <input
        type="password"
        placeholder="New password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Reset Password</button>
    </form>
  );
};
