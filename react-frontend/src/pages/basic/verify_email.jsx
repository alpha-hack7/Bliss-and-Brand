import { useState, useEffect } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { resendVerificationEmail, verifyEmail } from "../../api/auth/signup";
import { toast } from "react-toastify";

export const Check_Email = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";
  return (
    <div>
      <h2>Check your email</h2>
      <p>We have sent a verification email to: </p>
      {email && (
        <>
          <strong>{email}</strong>
          <button
            onClick={() =>
              navigate("resend-verification", { state: { email } })
            }
          >
            Resend Verification Email
          </button>
        </>
      )}
    </div>
  );
};

export const Resend_Email_Verification = () => {
  const location = useLocation();
  const email = location.state?.email || "";
  const [userEmail, setUserEmail] = useState(email);

  console.log(userEmail);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await resendVerificationEmail(userEmail);
      toast.success("Verification Email sent");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Enter your Email:</label>
        <input
          type="email"
          value={userEmail}
          id="email"
          onChange={(e) => setUserEmail(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

const Verify_email = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const key = decodeURIComponent(searchParams.get("key") || "");
  const [status, setStatus] = useState("loading");
  console.log(key);
  useEffect(() => {
    const verifyemail = async () => {
      try {
        if (!key) {
          setStatus("error");
          return;
        }
        await verifyEmail(key);
        setStatus("success");
      } catch (err) {
        console.log(err);
        setStatus("error");
      }
    };
    verifyemail();
  }, [key]);

  if (status === "loading") {
    navigate("/check-email");
    toast.info("Verifying email...");
  }
  if (status === "success") {
    navigate("/login");
    toast.success("Email verified.");
  }
  if (status === "error") {
    navigate("/signup");
    toast.error("Email Verification failed.");
  }
};

export default Verify_email;
