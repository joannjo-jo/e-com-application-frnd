import React, { useState, useEffect } from "react";
import axios from "axios";
import EcomNavbar from "./navbar";
import { useNavigate } from "react-router-dom";
import "./Profile.css"; 

function Profile() {
  const [user, setUser] = useState();
  const navi = useNavigate();

  

  function dataFetch() {
    const Id = localStorage.getItem("Id");
    axios
      .get("http://127.0.0.1:8008/route/userData/" + Id)
      .then((res) => {
        setUser(res.data.idData);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        alert("Error fetching users");
      });
  }

  useEffect(() => {
    const Id = localStorage.getItem("Id");
    if (!Id) {
      navi("/");
    } else {
     
        dataFetch();
      
    }
  }, []);

  return (
    <>
      <EcomNavbar />
      <div className="user-profile-wrapper">
        <div className="user-profile-card">
          <h2 className="user-profile-title">User Profile</h2>
          <div className="row">
            <div className="col-md-6 mb-3">
              <strong>Name:</strong>
              <p>{user?.name}</p>
            </div>
            <div className="col-md-6 mb-3">
              <strong>Email:</strong>
              <p>{user?.email}</p>
            </div>
            <div className="col-md-6 mb-3">
              <strong>Phone:</strong>
              <p>{user?.phone}</p>
            </div>
            <div className="col-md-6 mb-3">
              <strong>City:</strong>
              <p>{user?.city}</p>
            </div>
            <div className="col-md-6 mb-3">
              <strong>Street:</strong>
              <p>{user?.street}</p>
            </div>
            <div className="col-md-6 mb-3">
              <strong>Country:</strong>
              <p>{user?.country}</p>
            </div>
          </div>

          <div className="user-profile-btn-group">
            <button
              onClick={() => navi("/orderdata")}
              className="user-profile-btn user-profile-btn-action"
            >
              My Orders
            </button>
            <button
              onClick={() => navi("/wishlist")}
              className="user-profile-btn user-profile-btn-action"
            >
              My Wishlist
            </button>
          
            <button
              onClick={() => {
                localStorage.removeItem("Id");
                navi("/");
              }}
              className="user-profile-btn user-profile-btn-logout"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;
