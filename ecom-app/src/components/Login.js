import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Status } from "./FormProvider";
import axios from "axios";

import "./Login.css";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const { setFormdata } = useContext(Status);
  const navigate = useNavigate();

  const fnchange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const fnsubmit = (e) => {
    e.preventDefault();
    setFormdata(form);

    axios
      .post("http://127.0.0.1:8008/route/userLogin", form)
      .then((success) => {
        if (success.data.message === "Login successfully completed") {
          localStorage.setItem("Id", success.data.Id);
          if (success.data.console.role === "admin") {
            alert(success.data.message);
            navigate("/dash");
          } else {
            alert(success.data.message);
            navigate("/home");
          }
        } else {
          alert(success.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
      });
    console.log(form);
  };

  const handleRegister = () => {
    navigate("/Signin");
  };

  return (
    <>
      <div className="uhive-login-container">
        <div className="uhive-login-card">
          <h2 className="uhive-title">Welcome Back to UHIVE</h2>
          <p className="uhive-subtitle">Log in to continue</p>

          <form>
            <div className="uhive-floating-input">
              <input
                type="email"
                name="email"
                placeholder=" "
                onChange={fnchange}
                value={form.email}
                className="uhive-input"
                required
                id="email"
              />
              <label htmlFor="email">Email</label>
            </div>

            <div className="text-end">
              <Link to="/passwordRetain" className="uhive-link">
                Forgot Password?
              </Link>
            </div>

            <div className="uhive-floating-input">
              <input
                type="password"
                name="password"
                placeholder=" "
                onChange={fnchange}
                value={form.password}
                className="uhive-input"
                required
                id="password"
              />
              <label htmlFor="password">Password</label>
            </div>

            <button type="button" onClick={fnsubmit} className="uhive-btn">
              Log In
            </button>

            <div className="uhive-divider-with-text">
              <span>New to UHIVE?</span>
            </div>
            <button
              type="button"
              onClick={handleRegister}
              className="uhive-outline-btn"
            >
              Create Your Account
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
