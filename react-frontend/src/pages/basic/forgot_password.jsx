import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { forgotPassword, resetPassword } from "../../api/auth/login";
import { toast } from "react-toastify";

export const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const message = await forgotPassword(email);
      toast.success(message.message);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Forgot Password</h2>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Send Reset Link</button>
    </form>
  );
};

export const ResetPassword = () => {
  const navigate = useNavigate();
  const { uid, token } = useParams();
  const [password, setPassword] = useState("");
  const handleReset = async (e) => {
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
