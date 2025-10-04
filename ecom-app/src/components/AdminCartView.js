import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";  
import "./AdminCartView.css";

function AdminCartView() {
  const [cartData, setCartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8008/route/admin/all")
      .then((res) => {
        setCartData(res.data.cartData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Admin cart fetch error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="admin-dashboard-layout">
      <AdminSidebar />  

      <div className="admin-cart-main"> 
        <h2>All User Carts</h2>

        {loading ? (
          <p className="loading-msg">Loading...</p>
        ) : cartData.length === 0 ? (
          <p className="empty-msg">No cart items.</p>
        ) : (
          <table className="admin-cart-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {cartData.map((item, index) => (
                <tr key={item._id} className={index % 2 === 0 ? "even-row" : ""}>
                  <td>{item.userId?.name || "Unknown User"}</td>
                  <td>{item.productId?.name || "Unknown Product"}</td>
                  <td>{item.quantity}</td>
                  <td>${item.productId?.price?.toFixed(2) || "0.00"}</td>
                  <td>${(item.quantity * (item.productId?.price || 0)).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminCartView;
