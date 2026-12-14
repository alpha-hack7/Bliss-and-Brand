// Validating Form data before sending to backend
interface SignupFormData {
  username: string;
  email: string;
  password: string;
  confirm_password: string;
  role: "client" | "supplier";
}
interface SignupFormErrors {
  email?: string[];
  username?: string[];
  password?: string;
  confirm_password?: string;
}
export const validateFormData = (formdata: SignupFormData) => {
  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };
  const validateUsername = (username: string) => {
    return username.trim().length > 0;
  };
  const validatePasswordLength = (password: string) => {
    if (password.length < 8) {
      return "Password must be at least 8 characters";
    }
    return null;
  };
  const validatePassword = (password: string, confirm_password: string) => {
    if (password !== confirm_password) {
      return "Passwords do not match";
    }
    return null;
  };

  const newErrors: SignupFormErrors = {};

  if (!validateEmail(formdata.email)) {
    newErrors.email = ["Enter a valid email"];
  }
  if (!validateUsername(formdata.username)) {
    newErrors.username = ["Username cannot be empty"];
  }
  //check password length
  let password_error = validatePasswordLength(formdata.password);
  if (password_error) {
    newErrors.password = password_error;
  }
  //check password match
  let confirm_password_error = validatePassword(
    formdata.password,
    formdata.confirm_password,
  );
  if (confirm_password_error) {
    newErrors.confirm_password = confirm_password_error;
  }

  return newErrors;
};
