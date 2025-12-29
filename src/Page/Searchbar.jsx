import React from "react";

const Searchbar = () => {
  return (
    <div className="bg-light py-4 mt-5 mb-5">
      <div className="container">
        <div className="input-group">
          <select className="form-select" style={{ maxWidth: "100px" }}>
            <option>All</option>
            <option>Blogs</option>
            <option>Products</option>
          </select>
          <input
            type="text"
            className="form-control"
            placeholder="Search through blogs and products..."
          />
          <button className="btn btn-primary">Search</button>
        </div>
        <p className="mt-2 text-muted">Enter a search query to begin.</p>
      </div>
    </div>
  );
};

export default Searchbar;
