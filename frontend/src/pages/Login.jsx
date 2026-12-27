
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {

  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle Login Form Submission
  const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");
    setLoading(true);

    try {

      const response = await login(email.trim(), password);

      // Redirect according to user role
      const role = response.role?.toUpperCase();

      if (role === "ADMIN") {

        navigate("/admin-dashboard", { replace: true });

      } else if (role === "USER") {

  navigate("/user-dashboard", { replace: true });

      } else {

        setError("Unable to identify your account role.");
      }

    } catch (err) {

      setError(err.message || "Login failed. Please try again.");

    } finally {

      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">

        <p className="auth-tag">WELCOME BACK</p>

        <h1>Login to EventEase</h1>

        <p className="auth-description">
          Sign in to access your account and manage your bookings.
        </p>

        <form onSubmit={handleSubmit}>

          <label htmlFor="email">Email Address</label>

          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="password">Password</label>

          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

      </div>
    </section>
  );
}

export default Login;
