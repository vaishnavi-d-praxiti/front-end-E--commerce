
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser } from "react-icons/fa";
const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");
  const role = localStorage.getItem("role");
  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("role");
    navigate("/");
  };
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">E-Shop</Link>
        <div className="d-flex align-items-center ms-auto" style={{gap:12}}>
          <Link className="btn btn-outline-primary d-flex align-items-center" to="/cart">
            <FaShoppingCart className="me-2" /> Cart ({cartCount})
          </Link>
          {token ? (
            <>
              <Link className="btn btn-outline-secondary" to="/orders"><FaUser className="me-2"/> Orders</Link>
              {role === "admin" && <Link className="btn btn-primary" to="/admin">Admin</Link>}
              <button className="btn btn-danger" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-primary" to="/login">Login</Link>
              <Link className="btn btn-primary" to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
