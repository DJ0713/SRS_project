import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const success = login(username, password);

    if (success) {
      navigate("/orders");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Login</h1>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button className="btn-primary" onClick={handleLogin}>
          Login
        </button>

        <p style={{ marginTop: "10px", fontSize: "13px" }}>
          Demo login → admin / admin
        </p>
      </div>
    </div>
  );
};

export default Login;
