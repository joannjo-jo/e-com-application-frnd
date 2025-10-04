
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Status } from "./FormProvider";
import AdminSidebar from "./AdminSidebar"; 
import axios from "axios";
import "./AddProduct.css";
function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    brand: "",
    stock: "",
    status: "Available",
    fileimg: null,
  });

  const { setFormdata } = useContext(Status);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "fileimg") {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const fnsubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("category", form.category);
    formData.append("brand", form.brand);
    formData.append("stock", form.stock);
    formData.append("status", form.status);
    formData.append("fileimg", form.fileimg);

    setFormdata(form);
    axios
      .post("http://127.0.0.1:8008/route/productSave", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        alert(res.data.message);
        navigate("/dash");
      })
      .catch((err) => {
        console.error(err);
        alert("Error submitting form");
      });
  };

  return (
    <div className="admin-dashboard-layout">
      <AdminSidebar />
      <main className="addpdt-main">
        <div className="addpdt-card">
          <h2 className="addpdt-title">Add Product</h2>
          <form onSubmit={fnsubmit} encType="multipart/form-data">
            <label>Product Name</label>
            <input
            className="addpdt-input"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Description</label>
            <textarea
            className="addpdt-input"
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />
            <label>Price</label>
            <input
            className="addpdt-input"

              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
            />
            <label>Category</label>
            <input
            className="addpdt-input"
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            />
            <label>Brand</label>
            <input
            className="addpdt-input"
              type="text"
              name="brand"
              value={form.brand}
              onChange={handleChange}
              required
            />
            <label>Stock Quantity</label>
            <input
            className="addpdt-input"
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              required
            />
            <label>Status</label>
            <select
            className="addpdt-input"
              name="status"
              value={form.status}
              onChange={handleChange}
              required
            >
              <option value="Available">Available</option>
              <option value="Out of Stock">Out of Stock</option>
              <option value="Discontinued">Discontinued</option>
            </select>
            <label>Product Image</label>
            <input
            className="addpdt-input"
              type="file"
              name="fileimg"
              onChange={handleChange}
              required
            />

            <button type="submit" className="addpdt-btn">
              Submit
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default AddProduct;
