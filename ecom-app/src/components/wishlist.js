import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import EcomNavbar from "./navbar";
import "./Wishlist.css"; 

function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState([]);
  const userId = localStorage.getItem("Id"); 
const navigate = useNavigate();
  const fetchWishlist = () => {
    axios
      .get(`http://127.0.0.1:8008/route/wishlistdata/${userId}`)
      .then((res) => {
        setWishlistItems(res.data.wishlist || []);
      })
      .catch((err) => {
        console.error("Failed to fetch wishlist items:", err);
      });
  };

  const removeFromWishlist = (wishlistItemId) => {
    axios
      .post(`http://127.0.0.1:8008/route/wishlist/${wishlistItemId}`)
      .then(() => fetchWishlist())
      .catch((err) => {
        console.error("Failed to remove wishlist item:", err);
      });
  };

  useEffect(() => {
    if (!userId) {
      alert("User not logged in");
      return;
    }else{
       
         fetchWishlist();
      
    }
    
  }, [userId]);

  if (wishlistItems.length === 0)
    return (
      <>
        <EcomNavbar />
        <p className="cart-empty-message">
          Your wishlist is empty. Start adding your favorite products!
        </p>
      </>
    );

return (
    <>
      <EcomNavbar />
      {wishlistItems.length === 0 ? (
        <p className="wishlist-empty-message">
          Your wishlist is empty. Add some favorites!
        </p>
      ) : (
        <div className="wishlist-container">
          <h2 className="wishlist-title">Your Wishlist</h2>
          <div className="wishlist-items">
            {wishlistItems.map((item) => (
              <div key={item._id} className="wishlist-item-card">
                <img
                  src={`http://127.0.0.1:8008/${item.productId?.fileimg?.filename}`}
                  alt={item.productId?.name}
                  className="wishlist-item-img"
                />
                <div className="wishlist-item-details">
                  <h3 className="wishlist-item-name">{item.productId?.name}</h3>
                  <p className="wishlist-item-price">${item.productId?.price?.toFixed(2)}</p>
                  <button
                    className="wishlist-remove-btn"
                    onClick={() => removeFromWishlist(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default WishlistPage;