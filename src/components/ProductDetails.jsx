import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../redux/productsSlice";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { product, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="product-details-page">
        <p>Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-details-page">
        <p>Product not found.</p>
        <Link to="/products" className="back-link">
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <div className="details-card">
        <h1>Product Details</h1>
        <div className="detail-row">
          <span className="detail-label">ID:</span>
          <span className="detail-value">{product.id}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Name:</span>
          <span className="detail-value">{product.name}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Price:</span>
          <span className="detail-value price-tag">{product.price} $</span>
        </div>
        <Link to="/products" className="back-link">
          ← Back to Products
        </Link>
      </div>
    </div>
  );
}
