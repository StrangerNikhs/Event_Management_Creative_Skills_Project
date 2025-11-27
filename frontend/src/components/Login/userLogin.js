import React, { useState } from "react";
import "../Login/login.css";
import { useAuth } from "../hooks/useAuth.hooks";
import { Link, useNavigate } from "react-router-dom";
const Login = () => {
  const { getLogin } = useAuth();
  const navigate = useNavigate();
  // const connect = getConnection();  //getConnection
  // console.log(connect);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullFormData = {
      ...formData,
    };
    const data = await getLogin(fullFormData);
    if (data.status === 200) {
      navigate("/home");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-header">
          <span className="login-text">LOGIN</span>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <i className="fa fa-envelope"></i>
            <input
              type="email"
              name="email"
              placeholder="Email ID"
              value={formData.email}
              onChange={handleInputChange}
              // onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <i className="fa fa-lock"></i>
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              // onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="login-actions">
            <button type="submit" className="login-btn">
              LOGIN
            </button>
            <a href="/" className="forgot-link">
              Forgot Password?
            </a>
            <p className="register-text">
              <Link to="/register">REGISTER</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
