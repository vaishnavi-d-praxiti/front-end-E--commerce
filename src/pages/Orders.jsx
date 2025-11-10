import React, { useEffect, useState } from "react";
import API from "../api/axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // use AbortController to safely cancel the request
    const controller = new AbortController();

    const fetchOrders = async () => {
      try {
        const res = await API.get("orders/", { signal: controller.signal });
        // Some backends wrap results in {results: [...]}, others return a list
        const data = Array.isArray(res.data.results)
          ? res.data.results
          : res.data;
        setOrders(data);
      } catch (err) {
        // Ignore abort errors
        if (err.name !== "CanceledError" && err.name !== "AbortError") {
          console.error("Failed to load orders", err);
          setError("Failed to load orders");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();

    // real cleanup function (not a promise)
    return () => {
      controller.abort();
    };
  }, []);

  if (loading) return <p className="text-center mt-5">Loading orders…</p>;
  if (error) return <p className="text-danger text-center mt-5">{error}</p>;

  return (
    <div className="container my-4">
      <h3 className="mb-4 text-primary fw-bold">My Orders</h3>
      {orders.length === 0 ? (
        <div className="alert alert-info text-center">No orders yet.</div>
      ) : (
        orders.map((o) => (
          <div className="card mb-3 shadow-sm" key={o.id}>
            <div className="card-body">
              <h5 className="fw-bold">
                Order #{o.id} –{" "}
                <span className="text-secondary">{o.status}</span>
              </h5>
              <p>Total: ₹{o.total}</p>
              {o.items && o.items.length > 0 && (
                <ul className="mb-0">
                  {o.items.map((it) => (
                    <li key={it.id}>
                      {it.product?.name || "Unknown product"} × {it.qty}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
