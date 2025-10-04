import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import EcomNavbar from "./navbar";
import "./Cart.css";

function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const userId = localStorage.getItem("Id");
  const navigate = useNavigate();

  const fetchData = () => {
    axios
      .get(`http://127.0.0.1:8008/route/getCartItems/${userId}`)
      .then((res) => {
        setCartItems(res.data.cartData);
      })
      .catch((err) => {
        console.error("Failed to fetch cart items:", err);
      });
  };

  const updateQuantity = (cartItemId, newQuantity) => {
    axios
      .post(`http://127.0.0.1:8008/route/cart/updateQuantity/${cartItemId}`, {
        quantity: newQuantity,
      })
      .then(() => fetchData())
      .catch((err) => console.error("Failed to update quantity:", err));
  };

  const clearCart = () => {
    axios
      .post(`http://127.0.0.1:8008/route/clearCart/${userId}`)
      .then(() => fetchData())
      .catch((err) => {
        console.error("Failed to clear cart:", err);
      });
  };

  const removeItem = (cartItemId) => {
    axios
      .post(`http://127.0.0.1:8008/route/remove/${cartItemId}`)
      .then(() => fetchData())
      .catch((err) => {
        console.error("Failed to remove item:", err);
      });
  };
        
  const calculateTotal = () => {
    return cartItems
      .reduce((acc, item) => {
        const price = item.productId?.price || 0;
        const qty = item.quantity || 1;
        return acc + price * qty;
      }, 0)
      .toFixed(2);
  };
  const handleBuyNow = (pdtId) => {
    if (!userId) {
      alert("Please log in to place an order.");
      return;
    }

    navigate(`/order/${pdtId}`);
  };
  useEffect(() => {
    if (!userId) {
      alert("User not logged in");
      return;
    } else {
     
        fetchData();
      
    }
  }, [userId]);

  if (cartItems.length === 0)
    return (
      <>
        <EcomNavbar />
        <p className="cart-empty-message">
          Your cart is empty. Go add some products!
        </p>
      </>
    );

  return (
    <>
      <EcomNavbar />
      <div className="cart-container">
        <h2 className="cart-title">Your Cart</h2>

        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item-card" key={item._id}>
              <img
                src={`http://127.0.0.1:8008/${item.productId?.fileimg?.filename}`}
                alt={item.productId?.name}
                className="cart-item-img"
              />
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.productId?.name}</h3>
                <p className="cart-item-price">
                  Price: ${item.productId?.price?.toFixed(2)}
                </p>
                <p className="cart-item-quantity">Quantity: {item.quantity}</p>
                <button
                  className="quantity-button"
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                >
                  +
                </button>
                <button
                  className="quantity-button"
                  onClick={() => {
                    if (item.quantity > 1) {
                      updateQuantity(item._id, item.quantity - 1);
                    }
                  }}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <p className="cart-item-subtotal">
                  Subtotal: $
                  {(item.productId?.price * item.quantity).toFixed(2)}
                </p>
                <button
                  className="order-btn me-2"
                  onClick={() => handleBuyNow(item.productId?._id)}
                >
                  Place Order
                </button>
                <button
                  className="remove-btn"
                  onClick={() => removeItem(item._id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-total">
          <h3>Total: ${calculateTotal()}</h3>
          <button
            className="clear-cart-btn btn-outline p-2"
            onClick={clearCart}
          >
            Clear Cart
          </button>
          <button
            className="place-cartOrder-btn btn-outline p-2"
            onClick={() => navigate("/cartOrder")}
          >
            {" "}
            Place Order{" "}
          </button>
        </div>
      </div>
    </>
  );
}

export default CartPage;
