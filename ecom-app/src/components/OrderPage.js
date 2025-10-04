import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import EcomNavbar from "./navbar";
import "./OrderPage.css";

function OrderPage() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const userId = localStorage.getItem("Id");

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [shippingAddress, setShippingAddress] = useState({
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("COD");

  useEffect(() => {
    if (!productId) return;
    axios
      .get(`http://127.0.0.1:8008/route/productById/${productId}`)
      .then((res) => setProduct(res.data.idData))
      .catch(() => alert("Failed to load product"));
  }, [productId]);

  const incrementQuantity = () => {
    setQuantity(quantity + 1);
  };

  const decrementQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress({ ...shippingAddress, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userId) {
      alert("Please log in to place an order");
      navigate("/login");
      return;
    }

    const orderData = {
      userId,
      products: [
        {
          productId,
          quantity,
          price: product.price,
        },
      ],
      totalPrice: product.price * quantity,
      shippingAddress,
      paymentMethod,
    };

    axios
      .post("http://127.0.0.1:8008/route/order/create", orderData)
      .then(() => {
        alert("Order placed successfully!");
        navigate("/orderdata");
      })
      .catch(() => {
        alert("Failed to place order");
      });
  };

  if (!product)
    return <p className="uhive-order-loading">Loading product details...</p>;

  return (
    <div className="uhive-order-page">
      <EcomNavbar />
      <div className="container-fluid">
        
        <div className="uhive-order-cont mx-auto mt-2">
          <h2 className="uhive-order-title text-center mb-4">Order: {product.name}</h2>
          <p className="uhive-order-price text-center mb-3">
            Price per item: ${product.price.toFixed(2)}
          </p>

          <div className="d-flex align-items-center justify-content-center mb-3">
            <span className="uhive-order-quantity me-3">Quantity: {quantity}</span>
            <button
              className="btn btn-gold uhive-order-quantity-btn me-2"
              onClick={incrementQuantity}
            >
              +
            </button>
            <button
              className="btn btn-gold uhive-order-quantity-btn"
              onClick={decrementQuantity}
              disabled={quantity <= 1}
            >
              -
            </button>
          </div>

          <p className="uhive-order-subtotal text-center mb-4">
            Subtotal: ${(product.price * quantity).toFixed(2)}
          </p>

          <form onSubmit={handleSubmit} className="uhive-order-form">
            <h3 className="uhive-order-section-title mb-3">Shipping Address</h3>

            <div className="row g-3 mb-3">
              <div className="col-12">
                <input
                  type="text"
                  name="street"
                  placeholder="Street"
                  value={shippingAddress.street}
                  onChange={handleInputChange}
                  required
                  className="form-control uhive-order-input"
                />
              </div>

              <div className="col-md-6">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={shippingAddress.city}
                  onChange={handleInputChange}
                  required
                  className="form-control uhive-order-input"
                />
              </div>

              <div className="col-md-6">
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={shippingAddress.state}
                  onChange={handleInputChange}
                  required
                  className="form-control uhive-order-input"
                />
              </div>

              <div className="col-md-6">
                <input
                  type="text"
                  name="postalCode"
                  placeholder="Postal Code"
                  value={shippingAddress.postalCode}
                  onChange={handleInputChange}
                  required
                  className="form-control uhive-order-input"
                />
              </div>

              <div className="col-md-6">
                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  value={shippingAddress.country}
                  onChange={handleInputChange}
                  required
                  className="form-control uhive-order-input"
                />
              </div>
            </div>

            <h3 className="uhive-order-section-title mb-3">Payment Method</h3>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              required
              className="form-select uhive-order-select mb-4"
            >
              <option value="COD">Cash on Delivery</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Debit Card">Debit Card</option>
              <option value="Net Banking">Net Banking</option>
              <option value="UPI">UPI</option>
              <option value="Other">Other</option>
            </select>

            <button type="submit" className="btn btn-gold uhive-place-order-btn w-100">
              Place Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default OrderPage;
