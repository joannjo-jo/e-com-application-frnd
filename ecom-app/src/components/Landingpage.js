import React, { useState, useEffect } from "react";
import "./Homepage.css";
import axios from "axios";

import LandingNavbar from "./LandingNavbar";

function LandingPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8008/route/productAlldata")
      .then((response) => {
        setData(response.data.allData || []);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  return (
    <>
      <LandingNavbar />

      <div className="home-wrapper">
        <div className="home-banner">
          <h2>Welcome to UHIVE</h2>
          <p>Discover the latest trends</p>
        </div>

        <div>
          <div className="home-section-title">
            <h1>New Arrivals</h1>
          </div>

          <div className="home-product-grid">
            {data.map((item) => (
              <div key={item._id} className="home-product-card">
                <img
                  src={`http://127.0.0.1:8008/${item?.fileimg?.filename}`}
                  alt={item.name}
                  className="home-product-img"
                />
                <div className="home-product-info">
                  <p className="home-product-text">Category: {item.category}</p>
                  <p className="home-product-text">Brand: {item.brand}</p>
                  <p className="home-product-price">${item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div></div>
      </div>
    </>
  );
}

export default LandingPage;
