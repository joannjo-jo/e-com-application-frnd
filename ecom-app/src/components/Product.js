import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import EcomNavbar from "./navbar";
import { FiHeart } from "react-icons/fi";
import "./ProductDisplay.css";

function ProductDisplay() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistItemId, setWishlistItemId] = useState(null);

  const userId = localStorage.getItem("Id");

  const fetchData = () => {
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
  };

  const checkWishlistStatus = () => {
    if (!userId) return;

    axios
      .get(`http://127.0.0.1:8008/route/wishlistdata/${userId}`)
      .then((res) => {
        const wishlistItems = res.data.wishlist || [];
        const foundItem = wishlistItems.find(
          (wish) => wish.productId?._id === id
        );
        if (foundItem) {
          setIsWishlisted(true);
          setWishlistItemId(foundItem._id);
        } else {
          setIsWishlisted(false);
          setWishlistItemId(null);
        }
      })
      .catch((err) => {
        console.error("Error fetching wishlist:", err);
      });
  };

  const handleCart = (pdtId) => {
    if (!userId) {
      alert("Please log in to add to cart.");
      return;
    }

    axios
      .post("http://127.0.0.1:8008/route/addtocart", {
        userId,
        productId: pdtId,
        quantity: 1,
      })
      .then(() => {
        alert("Added to cart successfully!");
        navigate("/cart");
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to add to cart");
      });
  };

  const handleBuyNow = (pdtId) => {
    if (!userId) {
      alert("Please log in to place an order.");
      return;
    }

    navigate(`/order/${pdtId}`);
  };

  const addToWishlist = () => {
    axios
      .post("http://127.0.0.1:8008/route/wishlist/add", {
        userId,
        productId: id,
      })
      .then((res) => {
        const wishlistItem = res.data.data;
        setIsWishlisted(true);
        setWishlistItemId(wishlistItem._id);
        alert(res.data.message);
      })
      .catch((err) => {
        console.error("Error adding to wishlist:", err);
        alert("Failed to add to wishlist");
      });
  };

  const removeFromWishlist = () => {
    if (!wishlistItemId) return;
    axios
      .post(`http://127.0.0.1:8008/route/wishlist/${wishlistItemId}`)
      .then(() => {
        setIsWishlisted(false);
        setWishlistItemId(null);
        alert("Removed from wishlist");
      })
      .catch((err) => {
        console.error("Error removing from wishlist:", err);
        alert("Failed to remove from wishlist");
      });
  };

  useEffect(() => {
    fetchData();
    checkWishlistStatus();
  }, [id]);

  return (
    <div className="uhive-product-page">
      <EcomNavbar />
      <div className="uhive-product-container">
        <div className="uhive-product-card">
          <h2 className="uhive-title">Product Details</h2>
          <p className="uhive-subtitle">Explore your product below</p>

          {product ? (
            <div className="uhive-product-info">
              <div className="row">
                <div className="col sm-6 ms-5 ps-5">
                  <img
                    src={`http://127.0.0.1:8008/${product?.fileimg?.filename}`}
                    alt={product.name}
                    className="uhive-product-image"
                  />
                </div>
                <div className="col sm-6">
                  <p>
                    <strong>Name:</strong> {product.name}
                  </p>
                  <p>
                    <strong>Price:</strong> ${product.price}
                  </p>
                  <p>
                    <strong>Category:</strong> {product.category}
                  </p>
                  <p>
                    <strong>Brand:</strong> {product.brand}
                  </p>
                  <p>
                    <strong>Stock:</strong> {product.stock}
                  </p>
                  <p>
                    <strong>Status:</strong> {product.status}
                  </p>

                  <button className="uhive-btn" onClick={() => navigate(-1)}>
                    Back
                  </button>

                  <button
                    className="uhive-btn"
                    onClick={() => handleCart(product._id)}
                  >
                    Add to cart
                  </button>

                  <button
                    className="uhive-btn"
                    onClick={() => handleBuyNow(product._id)}
                  >
                    Place Order
                  </button>

                  <button
                    className={`wishlist-heart-btn ${
                      isWishlisted ? "wishlisted" : ""
                    }`}
                    onClick={isWishlisted ? removeFromWishlist : addToWishlist}
                    aria-label="Toggle wishlist"
                  >
                    <FiHeart size={24} />
                  </button>
                </div>
                <div className="col-sm-12 mt-5">
                  <p>
                    <strong>Description:</strong> {product.description}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="uhive-empty">Loading product...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDisplay;
