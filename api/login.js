module.exports = (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      success: false,
      message: "Method not allowed."
    });
  }

  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Please enter your email and password."
    });
  }

  const isValidUser =
    typeof email === "string" &&
    email.toLowerCase() === "student@example.com" &&
    password === "react123";

  if (!isValidUser) {
    return res.status(401).json({
      success: false,
      message: "Email or password is incorrect. Please try again."
    });
  }

  return res.status(200).json({
    success: true,
    message: "Login successful. Welcome to Nebula!"
  });
};
