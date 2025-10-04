import React, { useEffect, useState } from "react";
import axios from "axios";
import EcomNavbar from "./navbar";
import "./OrderData.css";

function OrderData() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem("Id");

  const fetchData = () => {
    if (!userId) {
      alert("User not logged in");
      return;
    }

    setLoading(true);
    axios
      .get(`http://127.0.0.1:8008/route/order/user/${userId}`)
      .then((res) => {
        const data = res.data?.data || [];
        setOrders(data.filter((order) => order._id));
      })
      .catch((err) => {
        console.error("Failed to fetch orders", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const cancelOrder = (order) => {
    const orderId = order._id;

    
    if (["Shipped", "Delivered", "Cancelled"].includes(order.orderStatus)) {
      alert(`This order cannot be cancelled as it is already "${order.orderStatus}".`);
      return;
    }

    if (!orderId) {
      console.error("Invalid order ID for cancellation.");
      return;
    }

    const confirmCancel = window.confirm("Are you sure you want to cancel this order?");
    if (!confirmCancel) return;

    axios
      .post(`http://127.0.0.1:8008/route/order/cancel/${orderId}`)
      .then((res) => {
        console.log("Order cancelled:", res.data);
        setSelectedOrder(null);
        fetchData();
      })
      .catch((err) => {
        console.error("Failed to cancel order:", err);
      });
  };

  useEffect(() => {
    fetchData();
  }, [userId]);

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleString();
  };

  const calculateExpectedDelivery = (createdAt) => {
    const date = new Date(createdAt);
    date.setDate(date.getDate() + 5);
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <>
        <EcomNavbar />
        <p className="uhive-order-loading">Loading your orders...</p>
      </>
    );
  }

  if (orders.length === 0) {
    return (
      <>
        <EcomNavbar />
        <p className="uhive-order-loading">No orders found.</p>
      </>
    );
  }

  return (
    <>
      <EcomNavbar />
      <div className="uhive-order-page container py-4">
        <h2 className="text-center mb-4">Your Orders</h2>

        {orders.map((order) => (
          <div className="order-card d-flex mb-4 p-3" key={order._id}>
            <div className="order-img">
              <img
                src={`http://127.0.0.1:8008/${
                  order.products[0]?.productId?.fileimg?.filename ||
                  "placeholder.jpg"
                }`}
                alt="product"
              />
            </div>

            <div className="order-details ps-4">
              <p>
                <strong>Product:</strong> {order.products[0]?.productId?.name}
              </p>
              <p>
                <strong>Quantity:</strong> {order.products[0]?.quantity}
              </p>
              <p>
                <strong>Price:</strong> ${order.products[0]?.price}
              </p>
              <p>
                <strong>Total Price:</strong> ${order.totalPrice?.toFixed(2)}
              </p>
              <p>
                <strong>Order Date:</strong> {formatDate(order.createdAt)}
              </p>

              <button
                className="btn btn-outline-danger mt-2 mx-2"
                onClick={() => setSelectedOrder(order)}
              >
                Track Order
              </button>
            </div>
          </div>
        ))}

        {selectedOrder && (
          <div className="modal-box">
            <div className="modal-data">
              <h4 className="mb-3">Order Details</h4>
              <p>
                <strong>Order ID:</strong> {selectedOrder._id}
              </p>
              <p>
                <strong>Payment Method:</strong> {selectedOrder.paymentMethod}
              </p>
              <p>
                <strong>Order Status:</strong> {selectedOrder.orderStatus}
              </p>
              <p>
                <strong>Payment Status:</strong> {selectedOrder.paymentStatus}
              </p>
              <p>
                <strong>Expected Delivery:</strong>{" "}
                {calculateExpectedDelivery(selectedOrder.createdAt)}
              </p>

              <h5 className="mt-3">Shipping Address</h5>
              <p>
                {selectedOrder.shippingAddress?.street},{" "}
                {selectedOrder.shippingAddress?.city}
              </p>
              <p>
                {selectedOrder.shippingAddress?.state},{" "}
                {selectedOrder.shippingAddress?.postalCode}
              </p>
              <p>{selectedOrder.shippingAddress?.country}</p>

              <button
                className="btn btn-secondary mt-3 me-2"
                onClick={() => setSelectedOrder(null)}
              >
                Close
              </button>

              <button
                className="btn btn-outline-secondary mt-3"
                onClick={() => cancelOrder(selectedOrder)}
                disabled={["Shipped", "Delivered", "Cancelled"].includes(
                  selectedOrder.orderStatus
                )}
                title={
                  ["Shipped", "Delivered", "Cancelled"].includes(
                    selectedOrder.orderStatus
                  )
                    ? "You cannot cancel this order anymore."
                    : "Click to cancel the order"
                }
              >
                Cancel Order
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default OrderData;
