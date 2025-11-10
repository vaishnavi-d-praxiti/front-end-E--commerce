
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const Cart = () => {
  const [cart,setCart]=useState([]);
  const navigate = useNavigate();
  useEffect(()=>setCart(JSON.parse(localStorage.getItem("cart")||"[]")),[]);
  const updateQty = (id,delta)=>{
    const c = cart.map(it=> it.id===id? {...it, qty: Math.max(1, it.qty+delta)} : it);
    setCart(c); localStorage.setItem("cart", JSON.stringify(c));
  };
  const removeItem = (id)=>{
    const c = cart.filter(it=>it.id!==id);
    setCart(c); localStorage.setItem("cart", JSON.stringify(c));
  };
  const total = cart.reduce((s,c)=>s + Number(c.price)*c.qty,0);
  return (
    <div>
      <h3>Cart</h3>
      {cart.length===0 ? <p>Your cart is empty. <Link to="/">Shop now</Link></p> : (
        <>
          <ul className="list-group mb-3">
            {cart.map(it=>(
              <li className="list-group-item d-flex justify-content-between align-items-center" key={it.id}>
                <div>
                  <strong>{it.name}</strong><br/> ₹{it.price} x {it.qty}
                </div>
                <div>
                  <button className="btn btn-sm btn-outline-secondary me-1" onClick={()=>updateQty(it.id,-1)}>-</button>
                  <button className="btn btn-sm btn-outline-secondary me-1" onClick={()=>updateQty(it.id,1)}>+</button>
                  <button className="btn btn-sm btn-danger" onClick={()=>removeItem(it.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="d-flex justify-content-between align-items-center">
            <h4>Total ₹{total.toFixed(2)}</h4>
            <button className="btn btn-primary" onClick={()=>navigate("/checkout")}>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};
export default Cart;
