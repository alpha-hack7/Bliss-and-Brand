// Validating Form data before sending to backend
export const validateFormData = (formdata) => {
  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };
  const validateUsername = (username) => {
    return username.trim().length > 0;
  };
  const validatePasswordLength = (password) => {
    if (password.length < 8) {
      return "Password must be over 8 characters";
    }
    return null;
  };
  const validatePassword = (password, confirm_password) => {
    if (password !== confirm_password) {
      return "Passwords do not match";
    }
    return null;
  };

  const newErrors = {};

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

  if (!formdata.role) {
    newErrors.role = "Select a role";
  }
  return newErrors;
};
