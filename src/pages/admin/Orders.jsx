
import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminSidebar from "../../components/AdminSidebar";
const Orders = () => {
  const [orders,setOrders]=useState([]);
  useEffect(()=>{ API.get("admin/orders/").then(res=> setOrders(res.data.results || res.data)).catch(err=>console.error(err)); },[]);
  const update = async (id,status)=>{ await API.put(`admin/orders/${id}/status/`, { status }); API.get("admin/orders/").then(res=> setOrders(res.data.results || res.data)); };
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <h3>Orders</h3>
        {orders.length===0 ? <p>No orders</p> : orders.map(o=>(
          <div className="card mb-2" key={o.id}>
            <div className="card-body">
              <h6>Order #{o.id} - {o.status}</h6>
              <p>Total: ₹{o.total}</p>
              <ul>{o.items.map(it=><li key={it.id}>{it.product.name} x{it.qty}</li>)}</ul>
              <div className="mt-2">
                <button className="btn btn-sm btn-primary me-1" onClick={()=>update(o.id,"Processing")}>Processing</button>
                <button className="btn btn-sm btn-success me-1" onClick={()=>update(o.id,"Shipped")}>Shipped</button>
                <button className="btn btn-sm btn-secondary" onClick={()=>update(o.id,"Delivered")}>Delivered</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Orders;
