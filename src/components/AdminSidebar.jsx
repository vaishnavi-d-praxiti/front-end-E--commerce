
import React from "react";
import { Link } from "react-router-dom";
const AdminSidebar = () => (
  <div className="admin-sidebar">
    <h5>Admin</h5>
    <ul className="list-unstyled mt-3">
      <li><Link to="/admin">Dashboard</Link></li>
      <li><Link to="/admin/products">Products</Link></li>
      <li><Link to="/admin/orders">Orders</Link></li>
    </ul>
  </div>
);
export default AdminSidebar;
