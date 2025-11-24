import React from "react";
import { Link } from "react-router";

const ProductCard = ({ product }) => {
    // console.log(product)
  const {_id,title, price_max, price_min} = product
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure className="px-4 pt-4">
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
          className="rounded-xl"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>
          ${price_max} - ${price_min}
        </p>
        <div className="card-actions">
          <Link to={`/product-details/${_id}`} className="btn btn-primary w-full">View Details</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
