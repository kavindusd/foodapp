import React from 'react';


const HeroImage = () => {
  return (
    <div className="hero-images-container">
      <div className="bg-circle-main"></div>

      <img src="/chickenBwl.png" alt="Main Salad" className="food-img img-main" />
      <img src="/seafoodnoodle.png" alt="Side Salad" className="food-img img-left" />
      <img src="/mixfriedrice.png" alt="Small Salad 1" className="food-img img-bottom-1" />
      <img src="/img4.png" alt="Small Salad 2" className="food-img img-bottom-2" />
    </div>
  );
};

export default HeroImage;  