
import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
const Checkout = () => {
  const cart = JSON.parse(localStorage.getItem("cart")||"[]");
  const navigate = useNavigate();
  const [address,setAddress]=useState({name:"",address:"",city:"",postal_code:"",country:""});
  const submit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("access_token");
    if(!token){ alert("Please login to checkout"); navigate("/login"); return; }
    const items = cart.map(c=>({product_id:c.id, qty:c.qty}));
    try{
      console.log("Order Payload →", { shipping_address: address, items });

      const res = await API.post("orders/", { shipping_address: address, items });
      localStorage.removeItem("cart");
      alert("Order placed: "+res.data.id);
      navigate("/orders");
    }catch(err){
      console.error(err);
      alert("Error placing order");
    }
  };
  const total = cart.reduce((s,c)=>s + Number(c.price)*c.qty,0);
  return (
    <div className="col-md-8 offset-md-2">
      <h3>Checkout</h3>
      <div className="card p-3 card-modern mb-3">
        <h5>Order Summary</h5>
        <ul>
          {cart.map(it=><li key={it.id}>{it.name} x{it.qty} - ₹{it.price}</li>)}
        </ul>
        <h5>Total: ₹{total.toFixed(2)}</h5>
      </div>
      <div className="card p-3 card-modern">
        <h5>Shipping Address</h5>
        <form onSubmit={submit}>
          <input className="form-control my-2" placeholder="Full name" value={address.name} onChange={e=>setAddress({...address,name:e.target.value})}/>
          <input className="form-control my-2" placeholder="Address" value={address.address} onChange={e=>setAddress({...address,address:e.target.value})}/>
          <input className="form-control my-2" placeholder="City" value={address.city} onChange={e=>setAddress({...address,city:e.target.value})}/>
          <input className="form-control my-2" placeholder="Postal code" value={address.postal_code} onChange={e=>setAddress({...address,postal_code:e.target.value})}/>
          <input className="form-control my-2" placeholder="Country" value={address.country} onChange={e=>setAddress({...address,country:e.target.value})}/>
          <button className="btn btn-success">Place Order</button>
        </form>
      </div>
    </div>
  );
};
export default Checkout;
