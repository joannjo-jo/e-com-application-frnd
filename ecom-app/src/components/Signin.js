import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Status } from "./FormProvider";
import axios from "axios";

import "./Signin.css";

function SignUp() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    country: "",
    state: "",
    city: "",
    street: "",
    postalCode: "",
  });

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
      .post("http://127.0.0.1:8008/route/userSave", form, {
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        alert(res.data.message);
        navigate("/login");
      })
      .catch((err) => {
        console.error(err);
        alert("Registration failed.");
      });
  };
  const handleSwitch = () => {
    navigate("/login");
  };

  return (
    <div className="uhive-signin-container">
      <div className="uhive-signin-card">
        <h2 className="uhive-title">Create Your UHIVE Account</h2>
        <p className="uhive-subtitle">Join the community today</p>

        <form onSubmit={fnsubmit}>
          <div className="row">
            <div className="col-sm-6">
              <div className="uhive-floating-input mb-3">
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder=" "
                  value={form.name}
                  onChange={fnchange}
                  className="uhive-input"
                  required
                />
                <label htmlFor="name">Name</label>
              </div>
              <div className="uhive-floating-input mb-3">
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  placeholder=" "
                  value={form.phone}
                  onChange={fnchange}
                  className="uhive-input"
                  required
                />
                <label htmlFor="phone">Phone</label>
              </div>

              <div className="uhive-floating-input mb-3">
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder=" "
                  value={form.email}
                  onChange={fnchange}
                  className="uhive-input"
                  required
                />
                <label htmlFor="email">Email</label>
              </div>

              <div className="uhive-floating-input mb-3">
                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder=" "
                  value={form.password}
                  onChange={fnchange}
                  className="uhive-input"
                  required
                />
                <label htmlFor="password">Password</label>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="uhive-floating-input mb-3">
                <input
                  type="text"
                  name="country"
                  id="country"
                  placeholder=" "
                  value={form.country}
                  onChange={fnchange}
                  className="uhive-input"
                  required
                />
                <label htmlFor="country">Country</label>
              </div>
              <div className="uhive-floating-input mb-3">
                <input
                  type="text"
                  name="state"
                  id="state"
                  placeholder=" "
                  value={form.state}
                  onChange={fnchange}
                  className="uhive-input"
                  required
                />
                <label htmlFor="state">State</label>
              </div>

              <div className="uhive-floating-input mb-3">
                <input
                  type="text"
                  name="city"
                  id="city"
                  placeholder=" "
                  value={form.city}
                  onChange={fnchange}
                  className="uhive-input"
                  required
                />
                <label htmlFor="city">City</label>
              </div>
              <div className="uhive-floating-input mb-3">
                <input
                  type="text"
                  name="street"
                  id="street"
                  placeholder=" "
                  value={form.street}
                  onChange={fnchange}
                  className="uhive-input"
                  required
                />
                <label htmlFor="street">Street</label>
              </div>
              <div className="uhive-floating-input mb-3">
                <input
                  type="number"
                  name="postalCode"
                  id="postalCode"
                  placeholder=" "
                  value={form.postalCode}
                  onChange={fnchange}
                  className="uhive-input"
                  required
                />
                <label htmlFor="postalCode">Postal Code</label>
              </div>
            </div>
          </div>

          <button type="submit" className="uhive-outline-btn">
            Sign Up
          </button>
          <button
            type="button"
            onClick={handleSwitch}
            className="uhive-outline-btn"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
