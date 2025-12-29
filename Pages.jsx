import React from "react";

const Login = () => {
  return (
    <div className="container">
      <div className="card">
        <h1>Login</h1>

        <div className="form-group">
          <input type="text" placeholder="Username" />
        </div>

        <div className="form-group">
          <input type="password" placeholder="Password" />
        </div>

        <button className="btn-primary">Login</button>
      </div>
    </div>
  );
};

export default Login;
