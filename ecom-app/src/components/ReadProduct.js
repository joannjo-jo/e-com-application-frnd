import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";
import "./ReadProduct.css";

function ReadProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8008/route/productById/${id}`)
      .then((res) => {
        if (res.data) {
          setProduct(res.data.idData);
        } else {
          alert("Product not found");
        }
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        alert("Error fetching product details");
      });
  }, [id]);

  return (
    <div className="admin-dashboard-layout">
      <AdminSidebar />
      <div className="admin-dashboard-main">
        <div className="admin-card shadow p-4">
          <h2 className="admin-dashboard-title mb-4">Product Details</h2>

          {product ? (
            <div className="read-product-details">
              <img
                src={`http://127.0.0.1:8008/${product?.fileimg?.filename}`}
                alt={product.name}
                className="read-product-image"
              />

              <div className="read-product-info">
                <p><strong>Name:</strong> {product.name}</p>
                <p><strong>Description:</strong> {product.description}</p>
                <p><strong>Price:</strong> ${product.price}</p>
                <p><strong>Category:</strong> {product.category}</p>
                <p><strong>Brand:</strong> {product.brand}</p>
                <p><strong>Stock:</strong> {product.stock}</p>
                <p><strong>Status:</strong> {product.status}</p>
              </div>

              <div className="read-product-back-btn">
                <button className="admin-btn-info-sm" onClick={() => navigate(-1)}>← Back</button>
              </div>
            </div>
          ) : (
            <p>Loading product...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReadProduct;
