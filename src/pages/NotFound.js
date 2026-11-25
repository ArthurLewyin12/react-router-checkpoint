import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="details">
      <h1 className="details-title">Page not found</h1>
      <p className="empty">
        This page doesn't exist. <Link to="/">Go back to the movies</Link>
      </p>
    </div>
  );
}

export default NotFound;
