import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  async function handleSubmit(e) {
  e.preventDefault();

  const response = await fetch("http://127.0.0.1:8000/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      password
    })
  });

const data = await response.json();

if (response.ok) {
  localStorage.setItem("token", data.token);
  setMessage("Login successful!");
  navigate("/hotels");
} else {
  setMessage(data.error);
}
}

 return (
  <main className="auth-page">
    <section className="auth-card">
      <div className="auth-heading">
        <p className="section-eyebrow">WELCOME TO SERENA</p>
        <h1>Welcome back.</h1>
        <p>
          Sign in to continue exploring your stays.
        </p>
      </div>

      <form className="serena-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="form-submit-button" type="submit">
          Login
        </button>
      </form>

      {message && <p className="form-message">{message}</p>}

      <p className="auth-switch">
        Don't have an account?{" "}
        <Link to="/register">Register</Link>
      </p>
    </section>
  </main>
);
}

export default Login;