import React from 'react';
import { Link } from 'react-router-dom';

const FoodCard = ({ id, image, name, price, isAvailable }) => {
  const displayPrice = price?.small || "0";

  return (
    <div className="col-md-4 mb-4">

      <div className="food-card text-center shadow-sm h-100">
        
        <div className="food-image-container position-relative">
          <span className={`badge position-absolute top-0 start-0 m-2 ${isAvailable ? 'bg-success' : 'bg-danger'}`}>
            {isAvailable ? 'Available' : 'Sold Out'}
          </span>

          <img 
            src={image} 
            alt={name} 
            className={`img-fluid food-card-img ${!isAvailable ? 'grayscale-subtle' : ''}`} 
          />
          
        </div>

        <div className="card-body mt-3">
          <h5 className="fw-bold">{name}</h5>
          <p className="text-muted fw-bold">RS. {displayPrice}.00</p>
          
          <Link 
            to={`/product/${id}`} 
            className={`btn ${isAvailable ? 'btn-orange-circle' : 'btn-secondary-circle'}`}
            title="View Details"
          >
            <i className="bi bi-arrow-right-short"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;