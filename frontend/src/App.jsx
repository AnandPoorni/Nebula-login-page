import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  function validateForm() {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!emailPattern.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Please enter your password.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setMessageType("");

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed. Please try again.");
        setMessageType("error");
        return;
      }

      setMessage(data.message);
      setMessageType("success");
      navigate("/dashboard", { state: { email } });
    } catch (error) {
      setMessage("Could not connect to the server. Please start the backend and try again.");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="login-layout">
        <div className="welcome-panel">
          <div className="brand">
            <span className="brand-icon">N</span>
            <span>Nebula</span>
          </div>
          <div className="welcome-copy">
            <p className="eyebrow">A CLEAR SPACE TO BEGIN</p>
            <h1>Good things<br />start here.</h1>
            <p>
              Sign in to continue to your workspace and keep your projects
              moving forward.
            </p>
          </div>
          <div className="panel-footer">
            <span className="footer-line"></span>
            <span>Simple. Focused. Yours.</span>
          </div>
          <div className="decor decor-one"></div>
          <div className="decor decor-two"></div>
        </div>

        <div className="form-panel">
          <div className="mobile-brand">
            <span className="brand-icon">N</span>
            <span>Nebula</span>
          </div>
          <div className="form-heading">
            <p className="eyebrow">WELCOME BACK</p>
            <h2>Sign in to Nebula</h2>
            <p>Enter your details below to access your account.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={errors.email ? "input-error" : ""}
              />
              {errors.email && <small className="field-error">{errors.email}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={errors.password ? "input-error" : ""}
              />
              {errors.password && <small className="field-error">{errors.password}</small>}
            </div>

            {message && (
              <div className={`message ${messageType}`} role="alert">
                {message}
              </div>
            )}

            <button className="primary-button" type="submit" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign in"}
              {!isLoading && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <div className="demo-note">
            <strong>Demo account</strong>
            <span>student@example.com</span>
            <span>react123</span>
          </div>
          <p className="copyright">© 2026 Nebula Workspace. Learning project.</p>
        </div>
      </section>
    </main>
  );
}

function Dashboard() {
  const navigate = useNavigate();
  const email = window.history.state?.usr?.email || "student@example.com";

  return (
    <main className="dashboard-page">
      <section className="dashboard-card">
        <div className="brand-mark">N</div>
        <p className="eyebrow">NEBULA WORKSPACE</p>
        <h1>Welcome aboard!</h1>
        <p className="dashboard-text">
          You are signed in. This is your sample dashboard page.
        </p>
        <div className="dashboard-info">
          <span className="status-dot"></span>
          Logged in as <strong>{email}</strong>
        </div>
        <button className="primary-button" onClick={() => navigate("/")}>
          Log out
        </button>
      </section>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
