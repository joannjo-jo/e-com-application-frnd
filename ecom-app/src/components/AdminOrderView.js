import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar"; 
import "./AdminOrderView.css"; 
function AdminOrderView() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const fetchAllOrders = () => {
    setLoading(true);
    axios
      .get("http://127.0.0.1:8008/route/order/all")
      .then((res) => {
        setOrders(res.data?.data || []);
      })
      .catch((err) => {
        console.error("Failed to fetch all orders", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleString();
  };

  
  const handleStatusChange = (orderId, field, value) => {
    setUpdatingOrderId(orderId); 

    axios
      .post(`http://127.0.0.1:8008/route/order/updateStatus/${orderId}`, {
        [field]: value,
      })
      .then((res) => {
       
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId ? { ...order, [field]: value } : order
          )
        );
      })
      .catch((err) => {
        console.error("Failed to update order status", err);
        alert("Failed to update order status");
      })
      .finally(() => {
        setUpdatingOrderId(null);
      });
  };

  return (
    <div className="admin-dashboard-layout">
      <AdminSidebar />
      <div className="admin-order-main">
        <h2>All Orders</h2>

        {loading ? (
          <p className="loading-msg">Loading orders...</p>
        ) : orders.length === 0 ? (
          <p className="empty-msg">No orders found.</p>
        ) : (
          <table className="admin-order-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>User</th>
                <th>Products</th>
                <th>Total Price</th>
                <th>Order Status</th>
                <th>Payment Status</th>
                <th>Created At</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order._id}</td>
                  <td>
                    {order.userId?.name} <br />
                    <small>{order.userId?.email}</small>
                  </td>
                  <td>
                    {order.products.map((item, index) => (
                      <div key={index}>
                        {item.productId?.name || "Deleted Product"} × {item.quantity}
                      </div>
                    ))}
                  </td>
                  <td>${order.totalPrice.toFixed(2)}</td>

                  
                  <td>
                    <select
                      value={order.orderStatus || "Pending"}
                      disabled={updatingOrderId === order._id}
                      onChange={(e) =>
                        handleStatusChange(order._id, "orderStatus", e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                  
                  <td>
                    <select
                      value={order.paymentStatus || "Pending"}
                      disabled={updatingOrderId === order._id}
                      onChange={(e) =>
                        handleStatusChange(order._id, "paymentStatus", e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                      <option value="Failed">Failed</option>
                    </select>
                  </td>

                  <td>{formatDate(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminOrderView;
