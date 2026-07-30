import { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { resendVerificationEmail, verifyEmail } from "../../api/auth/signup";

export const Check_Email = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const email = location.state?.email || "";
  return (
    <div>
      <h2>Check your email</h2>
      {email && (
        <>
          <p>We have sent a verification email to: </p>
          <strong>{email}</strong>
          <button
            onClick={() => {
              setLoading(true);
              navigate("resend-verification", { state: { email } });
            }}
            disabled={loading}
          >
            {loading ? "Resending..." : "Resend Verification Email"}
          </button>
        </>
      )}
      {!email && (
        <>
          <button
            onClick={() => {
              setLoading(true);
              navigate("resend-verification", { state: { email } });
            }}
            disabled={loading}
          >
            {loading ? "Resending..." : "Resend Verification Email"}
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
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await resendVerificationEmail(userEmail);
      toast.success("Verification Email sent");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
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
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

const Verify_email = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const key = searchParams.get("key") || "";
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

  useEffect(() => {
    if (status === "success") {
      navigate("/login");
      toast.success("Email verified.");
    }
    if (status === "error") {
      navigate("/check-email/resend-verification");
      toast.error("Email Verification failed.");
    }
    console.log(status);
  }, [status, navigate]);
  if (status === "loading") {
    return <p>Verifying your email ... </p>;
  }
  return null;
};

export default Verify_email;
