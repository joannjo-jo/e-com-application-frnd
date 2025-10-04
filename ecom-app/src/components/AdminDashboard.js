import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";
import { useNavigate } from "react-router-dom";
import "./Admindashboard.css";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchData = () => {
    axios
      .get("http://127.0.0.1:8008/route/productAlldata")
      .then((res) => {
        if (res.data.allData) {
          setProducts(res.data.allData);
        } else {
          alert("Failed to fetch product data");
        }
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        alert("Error fetching products");
      });
  };

  const toDelete = (pdtId) => {
    axios
      .post(`http://127.0.0.1:8008/route/toDelete/${pdtId}`)
      .then(() => fetchData())
      .catch((err) => console.log(err));
  };

  const createClick = () => navigate("/add");
  const readClick = (pdtId) => navigate(`/read/${pdtId}`);
  const editClick = (pdtId) => navigate(`/editproduct/${pdtId}`);

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="admin-dashboard-layout">
      <AdminSidebar />

      <div className="admin-dashboard-main">
        <div className="admin-card shadow p-4">
          <h2 className="admin-dashboard-title mb-4">Product Dashboard</h2>

          <div className="admin-text-end mb-3">
            <button className="admin-btn-success-sm" onClick={createClick}>
              + Create Product
            </button>
          </div>

          <div className="admin-table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Brand</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((pdt) => (
                  <tr key={pdt._id}>
                    <td className="admin-table-cell">
                      {" "}
                      <img
                        src={`http://127.0.0.1:8008/${pdt?.fileimg?.filename}`}
                        alt="Profile"
                        style={{ width: "50px", height: "50px" }}
                      />
                    </td>
                    <td className="admin-table-cell">{pdt.name}</td>
                    <td className="admin-table-cell">{pdt.description}</td>
                    <td className="admin-table-cell">{pdt.price}</td>
                    <td className="admin-table-cell">{pdt.category}</td>
                    <td className="admin-table-cell">{pdt.brand}</td>
                    <td className="admin-table-cell">{pdt.stock}</td>
                    <td className="admin-table-cell">{pdt.status}</td>

                    <td className="admin-table-cell">
                      <div className="admin-btn-group" role="group">
                        <button
                          className="admin-btn-info-sm"
                          onClick={() => readClick(pdt._id)}
                        >
                          Read
                        </button>
                        <button
                          className="admin-btn-warning-sm"
                          onClick={() => editClick(pdt._id)}
                        >
                          Edit
                        </button>
                        <button
                          className="admin-btn-danger-sm"
                          onClick={() => toDelete(pdt._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
