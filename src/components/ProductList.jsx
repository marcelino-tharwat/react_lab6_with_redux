import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../redux/productsSlice";
import "./ProductList.css";

export default function ProductList() {
  const dispatch = useDispatch();
  const { items: products, loading } = useSelector((state) => state.products);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    dispatch(deleteProduct(id));
  };

  const filteredProducts = products.filter((p) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;

    const idMatch = String(p.id) === term;
    const nameMatch = p.name.toLowerCase().includes(term);
    const priceMatch = String(p.price).includes(term);

    if (!isNaN(term) && idMatch) return true;
    if (idMatch) return true;

    return nameMatch || priceMatch;
  });

  const displayProducts = (() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return filteredProducts;

    const exactIdMatch = filteredProducts.filter((p) => String(p.id) === term);

    if (exactIdMatch.length > 0 && !isNaN(term)) {
      return exactIdMatch;
    }

    return filteredProducts;
  })();

  if (loading) {
    return (
      <div className="product-list-page">
        <h1>Our Products</h1>
        <p className="loading-text">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="product-list-page">
      <h1>Our Products</h1>

      <div className="product-list-header">
        <input
          type="text"
          className="search-bar"
          placeholder="Search Product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Link to="/products/add" className="add-btn">
          Add New Product
        </Link>
      </div>

      <table className="product-table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {displayProducts.length === 0 ? (
            <tr>
              <td colSpan="4" className="no-data">
                No products found.
              </td>
            </tr>
          ) : (
            displayProducts.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price} $</td>
                <td className="actions-cell">
                  <Link
                    to={`/products/edit/${p.id}`}
                    className="action-icon edit-icon"
                    title="Edit"
                  >
                    ✏️
                  </Link>
                  <Link
                    to={`/products/${p.id}`}
                    className="action-icon view-icon"
                    title="Details"
                  >
                    👁️
                  </Link>
                  <button
                    className="action-icon delete-icon"
                    title="Delete"
                    onClick={() => handleDelete(p.id)}
                  >
                    ❌
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
