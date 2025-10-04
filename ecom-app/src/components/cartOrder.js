import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import EcomNavbar from "./navbar";
import "./cartOrder.css";

function CartOrderPage() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("Id");

  const [cartItems, setCartItems] = useState([]);
  const [shippingAddress, setShippingAddress] = useState({
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("COD");

  useEffect(() => {
    if (!userId) {
      alert("Please login to place an order.");
      navigate("/login");
      return;
    }

  
    axios
      .get(`http://127.0.0.1:8008/route/getCartItems/${userId}`)
      .then((res) => setCartItems(res.data.cartData || []))
      .catch((err) => console.error("Failed to fetch cart items:", err));

   
    axios
      .get(`http://127.0.0.1:8008/route/userData/${userId}`)
      .then((res) => {
        const user = res.data.userData;
        if (user?.address) {
          setShippingAddress(user.address);
        }
      })
      .catch((err) => console.error("Failed to fetch user data:", err));
  }, [userId, navigate]);

  const calculateTotal = () => {
    return cartItems
      .reduce((acc, item) => acc + (item.productId?.price || 0) * item.quantity, 0)
      .toFixed(2);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Cart is empty. Cannot place order.");
      return;
    }

    const { street, city, state, postalCode, country } = shippingAddress;
    if (!street || !city || !state || !postalCode || !country) {
      alert("Please fill in all shipping address fields.");
      return;
    }

    const products = cartItems.map((item) => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: item.productId.price,
    }));

    const orderData = {
      userId,
      products,
      totalPrice: parseFloat(calculateTotal()),
      shippingAddress,
      paymentMethod,
    };

    axios
      .post("http://127.0.0.1:8008/route/order/create", orderData)
      .then(() => {
        alert("Order placed successfully!");
        navigate("/orderdata");
      })
      .catch((err) => {
        console.error("Order placement failed:", err);
        alert("Order placement failed");
      });
  };

  return (
    <>
      <EcomNavbar />
      <div className="container order-cart-container">
        <h2>Your Order</h2>

        {cartItems.length === 0 ? (
          <p className="text-center">Your cart is empty.</p>
        ) : (
          <div className="row">
          
            <div className="col-lg-8">
              {cartItems.map((item) => (
                <div className="order-item-card" key={item._id}>
                  <img
                    src={`http://127.0.0.1:8008/${item.productId?.fileimg?.filename}`}
                    alt={item.productId?.name}
                    className="order-item-img"
                  />
                  <div className="order-item-details">
                    <h3>{item.productId?.name}</h3>
                    <p>Qty: {item.quantity}</p>
                    <p>Price: ${item.productId?.price?.toFixed(2)}</p>
                    <p>
                      Subtotal: $
                      {(item.productId?.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            
            <div className="col-lg-4">
              <div className="order-total">
                <h3>Total: ${calculateTotal()}</h3>

                <h4>Shipping Address</h4>
                {["street", "city", "state", "postalCode", "country"].map((field) => (
                  <input
                    key={field}
                    type="text"
                    name={field}
                    placeholder={field[0].toUpperCase() + field.slice(1)}
                    value={shippingAddress[field]}
                    onChange={handleInputChange}
                    required
                  />
                ))}

                <h4>Payment Method</h4>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="COD">Cash on Delivery</option>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                  <option value="Net Banking">Net Banking</option>
                </select>

                <button className="place-order-btn" onClick={handlePlaceOrder}>
                  Place Order
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default CartOrderPage;
