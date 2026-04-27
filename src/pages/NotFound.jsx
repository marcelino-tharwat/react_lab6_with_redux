import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="notfound-page">
      <h1 className="notfound-code">404</h1>
      <h2 className="notfound-title">Page Not Found</h2>
      <p className="notfound-msg">
        Sorry, the page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="notfound-btn">
        Go Home
      </Link>
    </div>
  );
}
