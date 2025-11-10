import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("products/")
      .then((res) => {
        const data = res.data.results || res.data;
        setProducts(data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-5">Loading...</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Featured Products</h2>
        <Link to="/admin/products" className="text-decoration-none">
          Admin Panel →
        </Link>
      </div>

      <div className="row product-grid">
        {products.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="card-modern card">
             <img
  src={
    p.image
      ? `http://127.0.0.1:8000${p.image}`
      : `https://picsum.photos/600/400?random=${p.id}`
  }
  alt={p.name}
  className="card-img-top"
  onError={(e) =>
    (e.target.src = `https://picsum.photos/600/400?random=${p.id}`)
  }
/>

              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text text-muted">
                  {p.description ? p.description.substring(0, 100) : ""}
                </p>
                <div className="d-flex justify-content-between align-items-center">
                  <strong>₹{p.price}</strong>
                  <Link
                    to={`/product/${p.id}`}
                    className="btn btn-sm btn-outline-primary"
                  >
                    View
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
