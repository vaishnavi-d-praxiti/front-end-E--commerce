
import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminSidebar from "../../components/AdminSidebar";
const Products = () => {
  const [products,setProducts]=useState([]);
  const [form,setForm]=useState({name:"",price:"",stock:"",category:"",description:""});
  const fetch = ()=> API.get("admin/products/").then(res=> setProducts(res.data.results || res.data)).catch(err=>console.error(err));
  useEffect(()=>fetch(),[]);
  const submit = async (e)=>{
    e.preventDefault();
    try{ await API.post("admin/products/", form); setForm({name:"",price:"",stock:"",category:"",description:""}); fetch(); }
    catch(err){ console.error(err); alert("Error creating product"); }
  };
  const remove = async (id)=>{ if(!window.confirm("Delete?")) return; await API.delete(`admin/products/${id}/`); fetch(); };
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <h3>Products</h3>
        <div className="row">
          <div className="col-md-6">
            <form onSubmit={submit} className="card p-3 card-modern mb-3">
              <h5>Create Product</h5>
              <input className="form-control my-1" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
              <input className="form-control my-1" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/>
              <input className="form-control my-1" placeholder="Stock" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/>
              <input className="form-control my-1" placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/>
              <textarea className="form-control my-1" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
              <button className="btn btn-primary mt-2">Create</button>
            </form>
          </div>
          <div className="col-md-6">
            <div className="card p-2 card-modern">
              <h5>Products List</h5>
              <ul className="list-group">
                {products.map(p=>(
                  <li key={p.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{p.name}</strong><br/><small>₹{p.price} • {p.stock} in stock</small>
                    </div>
                    <div>
                      <button className="btn btn-sm btn-danger" onClick={()=>remove(p.id)}>Delete</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Products;
