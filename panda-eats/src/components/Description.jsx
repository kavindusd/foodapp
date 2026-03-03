import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Descriptions = () => {
  const navigate = useNavigate();
  const products = [
    {
      price: "Rs. 800",
      title: "The Ultimate Zesty Chicken Bowl",
      desc: "Fresh, fast, and flavorful. Tender grilled chicken and creamy avocado meet a crisp medley of seasonal greens and veggies. Topped with a zingy herb vinaigrette."
    },
    {
      price: "Rs. 950",
      title: "Atlantic Salmon Garden Salad",
      desc: "Premium pan-seared salmon served over a bed of baby spinach, cherry tomatoes, and balsamic glaze for a light yet filling meal that satisfies."
    },
    {
      price: "Rs. 600",
      title: "Classic Mediterranean Veggie",
      desc: "A bright, clean bite that doesn't skimp on satisfaction. Features kalamata olives, feta cheese, and cucumber with a lemon-tahini dressing."
    }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % products.length);
    }, 4000); 
    return () => clearInterval(timer);
  }, [products.length]);

  return (
    <div className="description-container">
      <div key={index} className="animated-text-group">
        <h1 className="display-4 fw-bold product-price">{products[index].price}</h1>
        <h2 className="h4 fw-bold mb-3 product-title">{products[index].title}</h2>
        <div className="description-fixed-height">
          <p className="text-muted product-text">
            {products[index].desc}
          </p>
        </div>
      </div>
      
      <button className="btn order-now-btn mt-3" onClick={() => navigate('/foods')}>
        Order Now <i className="bi bi-arrow-right"></i>
      </button>
    </div>
  );
};

export default Descriptions;