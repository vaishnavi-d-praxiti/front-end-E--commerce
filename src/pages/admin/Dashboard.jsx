
import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminSidebar from "../../components/AdminSidebar";
const Dashboard = () => {
  const [kpis,setKpis]=useState({orders:0,products:0,revenue:0,pending:0});
  useEffect(()=>{
    Promise.all([API.get("admin/orders/").catch(()=>null), API.get("admin/products/").catch(()=>null)]).then(([oRes,pRes])=>{
      const orders = oRes ? (oRes.data.results || oRes.data) : [];
      const products = pRes ? (pRes.data.results || pRes.data) : [];
      const revenue = orders.reduce((s,o)=> s + Number(o.total || 0),0);
      const pending = orders.filter(o=>o.status==="Pending").length;
      setKpis({orders: orders.length, products: products.length, revenue, pending});
    }).catch(err=>console.error(err));
  },[]);
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <h3>Admin Dashboard</h3>
        <div className="row mt-3">
          <div className="col-md-3"><div className="kpi">Total Orders<br/><strong>{kpis.orders}</strong></div></div>
          <div className="col-md-3"><div className="kpi">Pending Orders<br/><strong>{kpis.pending}</strong></div></div>
          <div className="col-md-3"><div className="kpi">Products<br/><strong>{kpis.products}</strong></div></div>
          <div className="col-md-3"><div className="kpi">Revenue<br/><strong>₹{kpis.revenue.toFixed(2)}</strong></div></div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
