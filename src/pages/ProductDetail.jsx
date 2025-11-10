import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { useParams, useNavigate } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function fetchProduct() {
      try {
        const res = await API.get(`products/${id}/`);
        if (active) setProduct(res.data);
      } catch (err) {
        console.error("Failed to load product", err);
      }
    }

    fetchProduct();
    return () => {
      active = false;
    };
  }, [id]);

  // ✅ Add-to-cart handler
  const addToCart = () => {
    if (!product) return;

    // Retrieve existing cart from localStorage
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if item already in cart
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.qty += 1; // increase quantity if already in cart
    } else {
      cart.push({ ...product, qty: 1 });
    }

    // Save back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${product.name} added to cart!`);
    navigate("/cart"); // redirect to cart page (optional)
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 text-center">
<img
  src={
    product.image
      ? `http://127.0.0.1:8000${product.image}`
      : `https://picsum.photos/800/600?random=${product.id}`
  }
  alt={product.name}
  className="img-fluid rounded shadow"
  onError={(e) =>
    (e.target.src = `https://picsum.photos/800/600?random=${product.id}`)
  }
/>


        </div>
        <div className="col-md-6">
          <h2 className="fw-bold">{product.name}</h2>
          <p className="text-muted">{product.category}</p>
          <h4 className="text-success mb-3">₹{product.price}</h4>
          <p>{product.description}</p>
          <button className="btn btn-primary btn-lg mt-3" onClick={addToCart}>
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
