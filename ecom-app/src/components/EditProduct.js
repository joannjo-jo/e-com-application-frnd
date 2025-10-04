import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import "./EditProducts.css";

function EditProductPage() {
  const { pdtId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    brand: "",
    stock: "",
    status: "",
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    console.log("Editing product ID:", pdtId);
    if (!pdtId) {
      alert("Product ID is missing in URL");
      navigate("/dash");
      return;
    }

    axios
      .get(`http://127.0.0.1:8008/route/productById/${pdtId}`)
      .then((res) => {
        const data = res.data.idData;
        console.log("Fetched product data:", data);
        if (data) {
          setProduct({
            name: data.name || "",
            description: data.description || "",
            price: data.price || "",
            category: data.category || "",
            brand: data.brand || "",
            stock: data.stock || "",
            status: data.status || "",
          });
        } else {
          alert("Product data not found");
          navigate("/dash");
        }
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        alert("Failed to fetch product details.");
        navigate("/dash");
      })
      .finally(() => setLoading(false));
  }, [pdtId, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product.name || !product.price) {
      alert("Please fill required fields: Name and Price.");
      return;
    }

    setUpdating(true);

    try {
      const res = await axios.post(
        `http://127.0.0.1:8008/route/updateProduct/${pdtId}`,
        product
      );
      console.log("Update response:", res.data);
      alert("Product updated successfully!");
      navigate("/dash");
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update product.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <p>Loading product details...</p>;

  return (
    <div className="admin-dashboard-layout">
      <AdminSidebar />
      <div className="edit-product-container">
        <h2>Edit Product</h2>
        <form onSubmit={handleSubmit} className="edit-product-form">
          <label>
            Name*:
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              required
              disabled={updating}
            />
          </label>

          <label>
            Description:
            <textarea
              name="description"
              value={product.description}
              onChange={handleChange}
              disabled={updating}
            />
          </label>

          <label>
            Price*:
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              required
              disabled={updating}
              step="0.01"
            />
          </label>

          <label>
            Category:
            <input
              type="text"
              name="category"
              value={product.category}
              onChange={handleChange}
              disabled={updating}
            />
          </label>

          <label>
            Brand:
            <input
              type="text"
              name="brand"
              value={product.brand}
              onChange={handleChange}
              disabled={updating}
            />
          </label>

          <label>
            Stock:
            <input
              type="number"
              name="stock"
              value={product.stock}
              onChange={handleChange}
              disabled={updating}
              min="0"
            />
          </label>

          <label>
            Status:
            <select
              name="status"
              value={product.status}
              onChange={handleChange}
              disabled={updating}
            >
              <option value="">Select status</option>
              <option value="Available">Available</option>
              <option value="OutOfStock">Out Of Stock</option>
              <option value="Discontinued">Discontinued</option>
            </select>
          </label>

          <button
            type="submit"
            className="admin-btn-success-sm"
            disabled={updating}
          >
            {updating ? "Updating..." : "Update Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditProductPage;
