import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Login/login.css";
import { useAuth } from "../hooks/useAuth.hooks";
import { useNavigate } from "react-router-dom";
const Register = () => {
  const navigate = useNavigate();
  const { RegisterUser } = useAuth();
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
  });

  console.log(userData);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const fullUserData = { ...userData };
      const response = await RegisterUser(fullUserData);
      if (response?.status === 200 || response?.status === 201) {
        navigate("/");
        setUserData({
          username: "",
          email: "",
          password: "",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        background: "linear-gradient(180deg, #3a0d0d, #8b0000)",
      }}
    >
      <div
        className="card shadow p-4 register-card"
        style={{
          width: "400px",
          background: "linear-gradient(180deg, #3a0d0d, #8b0000)",
          border: "1px solid #ffdb4d",
        }}
      >
        <h3 className="text-center mb-4 text-warning">Register</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3 text-warning">
            <label>Username</label>
            <input
              type="text"
              name="username"
              className="form-control"
              value={userData.username}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="mb-3 text-warning">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={userData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="mb-3 text-warning">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={userData.password}
              onChange={handleInputChange}
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-warning w-100 text-danger mt-3"
          >
            Register
          </button>
        </form>
        <p className="footer-text">
          You have already Register? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
