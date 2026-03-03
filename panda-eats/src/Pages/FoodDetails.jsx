import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';   

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [foodItem, setFoodItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("small");
  const [quantity, setQuantity] = useState(1);



  useEffect(() => {
     window.scrollTo(0, 0);
      const fetchFoodItem = async () => {
        try{
          const response = await axios.get(`http://localhost:5000/api/foods/${id}`);
          setFoodItem(response.data);
          setLoading(false);
        }
        catch(error){
          console.error('Error fetching food items:', error);
          setLoading(false);
        }
      };
      fetchFoodItem();
     }, [id]);

  if (loading) return <div className="text-center my-5"><h1>Loading Product...</h1></div>;


  if (!foodItem) return <div className="container mt-5 pt-5"><h2>This Meal is Not Found</h2></div>;


  const currentPrice = Number(foodItem.price[selectedSize]);
  const totalPrice = currentPrice * quantity;


  const handleAddToCart = () => {
    addToCart({
      id: foodItem._id,
      name: foodItem.name,
      image: foodItem.image,
      size: selectedSize,
      price: currentPrice,    
      qty: quantity,
      totalprice: totalPrice
    });
  };

  return (
    <div className="container mt-5 pt-5 animate-fade-in">
      <div className="row align-items-center min-vh-75">
        {/* Left: Product Image */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <div className="detail-image-wrapper">
            <img src={foodItem.image} alt={foodItem.name} className="img-fluid food-detail-img" />
            <div className="detail-bg-blob"></div>
          </div>
        </div>

        <div className="col-md-6">
          <h1 className="display-4 fw-bold">{foodItem.name}</h1>
          
          <h2 className="text-orange mb-4 fw-bold">
            Rs. {currentPrice}.00 
            {quantity > 1 && <span className="text-muted fs-6 ms-2">(Total: Rs. {totalPrice})</span>}
          </h2>
          
          <p className="text-muted mb-4">{foodItem.description}</p>

          <div className="mb-4">
            <label className="fw-bold mb-2 d-block">Choose Portion:</label>
            <div className="btn-group">
              {Object.keys(foodItem.price).map((size) => (
                <button
                  key={size}
                  className={`btn btn-outline-orange rounded-pill me-2 ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size.charAt(0).toUpperCase() + size.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <label className="fw-bold mb-2 d-block">Quantity:</label>
            <div className="d-flex align-items-center bg-light rounded-pill p-1 shadow-sm" style={{ width: 'fit-content' }}>
              <button className="btn btn-qty" onClick={() => quantity > 0 && setQuantity(q => q - 1)}>
                <i className="bi bi-dash"></i>
              </button>
              <span className="mx-3 fw-bold">{quantity}</span>
              <button className="btn btn-qty" onClick={() => quantity < 5 && setQuantity(q => q + 1)}>
                <i className="bi bi-plus"></i>
              </button>
            </div>
          </div>

          <button 
            className={`btn order-now-btn px-5 py-3 ${(!foodItem.isAvailable || quantity === 0) ? 'disabled-btn' : ''}`}
            disabled={quantity === 0 || !foodItem.isAvailable }
            onClick={handleAddToCart}
          >
            {!foodItem.isAvailable ? 'Out of Stock' : 'Add to Cart →'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;