import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Demo account for this assignment only.
const demoUser = {
  email: "student@example.com",
  password: "react123"
};

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Please enter your email and password."
    });
  }

  const isValidUser =
    email.toLowerCase() === demoUser.email &&
    password === demoUser.password;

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
});

app.listen(PORT, () => {
  console.log(`Nebula API is running at http://localhost:${PORT}`);
});
