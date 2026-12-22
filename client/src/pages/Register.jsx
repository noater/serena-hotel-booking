import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
     const [name, setName] = useState("");
     const [email, setEmail] = useState("");
     const [password, setPassword] = useState("");
     const [message, setMessage] = useState("");
     const navigate = useNavigate();

async function handleSubmit(e) {
  e.preventDefault();

  const response = await fetch("http://127.0.0.1:8000/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name,
      email,
      password
    })
  });

  const data = await response.json();

if (response.ok) {
  navigate("/login");
} else {
  setMessage(data.error);
}
}
  return (
  <main className="auth-page">
    <section className="auth-card">
      <div className="auth-heading">
        <p className="section-eyebrow">JOIN SERENA</p>
        <h1>Create an account.</h1>
        <p>
          Register to explore our hotels and reserve your stay.
        </p>
      </div>

      <form className="serena-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="register-name">Name</label>
          <input
            id="register-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="register-email">Email</label>
          <input
            id="register-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="form-submit-button" type="submit">
          Create Account
        </button>
      </form>

      {message && <p className="form-message">{message}</p>}

      <p className="auth-switch">
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>
    </section>
  </main>
);
}

export default Register;